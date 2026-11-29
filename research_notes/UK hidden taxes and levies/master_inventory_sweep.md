# Completeness sweep: every UK tax, levy and tax-like compulsory charge, reconciled against official classifications (as at 29 November 2026)

**Scope and method.** I checked three official lists line by line against our seven topic notes:

1. The OBR October 2026 EFO, Table A.5 "Current receipts" (every receipt line, 2025-26 outturn to 2031-32).
2. The ONS Public Sector Finances Appendix D, "Public sector current receipts" (published 20 November 2026). This is the most granular official list of what ONS classifies as a tax.
3. HMRC's "Tax and NICs receipts" Table 2, which covers every tax HMRC administers (cash basis, to 2025-26).

I then checked the devolved taxes (OBR devolved pages, Revenue Scotland, WRA, NI regional rates order). Next I filled in rate and revenue data for items our notes lack, from gov.uk and legislation.gov.uk.

The OBR "detailed forecast tables" and "devolved charts and tables" downloads on obr.uk returned "No Access", so they were not used. I used the gov.uk-hosted EFO PDF instead.

**Key sources (cited throughout):**
- **[OBR-A5]** OBR, *Economic and fiscal outlook – October 2026*, Table A.5 (p.184) — https://assets.publishing.service.gov.uk/media/6ae4a7a9ec36e258a1998484/economic-and-fiscal-outlook-october-2026-web-accessible.pdf
- **[ONS-D]** ONS, *Public sector finances Appendix D: public sector current receipts* (Oct 2026 release; full-year 2025-26 vs 2024-25, accrued, £m) — https://www.ons.gov.uk/economy/governmentpublicsectorandtaxes/publicsectorfinance/datasets/appendixdpublicsectorcurrentreceipts
- **[HMRC-NS]** HMRC, *Tax and NICs receipts for the UK*, NS_Table, Table 2 "HMRC receipts by financial year" (cash, £m) — https://www.gov.uk/government/statistics/hmrc-tax-and-nics-receipts-for-the-uk (file: https://assets.publishing.service.gov.uk/media/6af706889be17c68c69ca800/NS_Table.ods)
- **[OBR-TBT]** OBR, *Tax by tax, spend by spend* — https://obr.uk/forecasts-in-depth/tax-by-tax-spend-by-spend/

---

## 1. Reconciliation: what do the official lists contain that our notes do not?

### Takeaway
All three official lists show our notes cover every large-revenue tax except **property transaction taxes (SDLT/LBTT/LTT/ATED, £16.6bn)** and **customs duties (£5.0bn)**. Neither had a dedicated entry.

The bigger completeness gap is the long tail that ONS classifies as taxes but which looks like fees or industry levies. Together these are worth roughly £9bn+ a year:
- National Lottery payments to good causes, £1.7bn
- Feed-in Tariffs, £1.8bn
- Bank of England levy, £0.6bn
- Immigration skills charge, £0.6bn
- "Levy funded bodies", £0.6bn
- Land Registry fees, £0.5bn
- Companies House fees, £0.25bn
- British Transport Police, ATOL, lighthouse dues, DVLA first-registration fees, the PPF levy, the Economic Crime Levy
- £8bn of "miscellaneous other taxes" apart from IHT

Also missing are the devolved taxes (Scottish income tax £18.6bn; Welsh rates £3.3bn; LBTT ~£0.95bn; NI regional rate ~£0.9bn).

### Cited Findings

**A. OBR Table A.5: every receipt line (£bn).** Lines in bold were missing from or thin in our notes before this sweep.

| OBR line | 2025-26 outturn | 2026-27 forecast | Covered in our notes? |
|---|---|---|---|
| Income tax (PAYE 280.5; SA 54.1; other −5.2) | 329.3 | 365.4 | Yes (stealth_fiscal_drag) |
| National Insurance contributions | 204.4 | 214.2 | Partly: Class 1 covered; **Class 2/3/4 not** |
| VAT | 180.3 | 186.4 | Yes (product_consumption) |
| Corporation tax (onshore 96.5, offshore 1.8; incl. **Pillar 2**) | 98.3 | 109.0 | CT brief only; **Pillar 2 not** |
| **Petroleum revenue tax** | −0.4 | −0.4 | **No** |
| Fuel duties | 24.6 | 23.9 | Yes |
| Business rates | 33.6 | 35.1 | Yes |
| Council tax (incl. high-value surcharge) | 50.4 | 54.0 | Yes; **premiums not** |
| VAT refunds (to public bodies; offset in spending) | 30.5 | 31.3 | n/a (accounting) |
| Capital gains tax | 24.3 | 25.6 | Yes (stealth) |
| Inheritance tax | 8.5 | 9.1 | Yes (stealth) |
| **Property transaction taxes (SDLT, LBTT, LTT, ATED)** | 16.6 | 16.5 | **Only as a line in aggregate notes** |
| Stamp taxes on shares | 4.7 | 5.1 | Yes |
| Tobacco duties | 7.5 | 7.4 | Yes |
| Alcohol duties | 12.4 | 12.8 | Yes |
| Air passenger duty (incl. Scottish ADT) | 4.6 | 4.9 | Yes; **ADT not** |
| Insurance premium tax | 9.0 | 9.2 | Yes |
| Climate change levy (incl. CPS) | 1.7 | 1.8 | Yes |
| Bank levy | 1.5 | 1.6 | Yes |
| Bank surcharge | 1.2 | 1.6 | Yes |
| Apprenticeship levy | 4.3 | 4.6 | Yes |
| Digital services tax | 0.9 | 1.1 | Yes |
| **Other HMRC taxes** (landfill, aggregates, betting & gaming, **customs**, **DPT**, SDIL, **RPDT**, CBAM, vaping, PPT) | 11.2 | 11.9 | Partly: **customs, DPT, RPDT not** |
| Vehicle excise duties | 8.9 | 9.4 | Yes |
| Licence fee receipts | 3.9 | 3.9 | Yes |
| Environmental levies | 13.7 | 14.3 | Yes |
| Emissions trading scheme | 2.1 | 2.8 | Yes |
| Energy profits levy | 2.8 | 3.8 | Yes |
| Electricity generator levy | 0.0 | 0.6 | Yes |
| **Other taxes** | 13.6 | 15.9 | **Not itemised by OBR** (see ONS list below) |
| National Accounts taxes (total) | 1,105 | 1,183 | |
| Current receipts (total) | 1,231 | 1,316 | |

Sources: [OBR-A5]. The footnotes say: "Other HMRC taxes" = "landfill tax and aggregates levy (ex devolved), betting and gaming duties, customs duties, diverted profits tax, soft drinks industry levy, residential property developer tax, the carbon border adjustment mechanism, vaping tax, and plastic packaging tax"; property transaction taxes "Includes stamp duty land tax, devolved property transaction taxes, and the annual tax on enveloped dwellings"; APD "Includes Scottish air departure tax"; CT "includes Pillar 2 taxes"; council tax "Includes high-value council tax surcharge".

- UK oil and gas revenues (offshore CT, PRT and EPL) were £4.1bn in 2025-26 and are forecast at £5.1bn in 2026-27, falling to £0.0bn by 2031-32 — [OBR-A5](https://assets.publishing.service.gov.uk/media/6ae4a7a9ec36e258a1998484/economic-and-fiscal-outlook-october-2026-web-accessible.pdf)
- The OBR's "Other taxes" grows from £13.6bn (2025-26) to £18.3bn (2031-32). The EFO does not itemise this line — [OBR-A5](https://assets.publishing.service.gov.uk/media/6ae4a7a9ec36e258a1998484/economic-and-fiscal-outlook-october-2026-web-accessible.pdf)
- OBR para 3.44: "tariff suspension extensions" are among the smaller measures extended through repeated short-term decisions — [OBR EFO Oct 2026](https://assets.publishing.service.gov.uk/media/6ae4a7a9ec36e258a1998484/economic-and-fiscal-outlook-october-2026-web-accessible.pdf)

**B. ONS Appendix D: the full ONS tax list, 2025-26 (accrued, £m).** These are the series ONS classifies as taxes. Items in bold are absent from our notes.

| ONS series (code) | 2025-26 £m | 2024-25 £m |
|---|---|---|
| VAT total (NZGF) / of which refunds (AHGO) | 210,830 / 30,504 | 202,575 / 29,435 |
| Fuel duties (CUDG) | 24,559 | 24,359 |
| Business rates (CUKY) | 30,269 | 28,618 |
| Stamp duty land tax (MM9F; includes devolved) | 16,627 | 15,227 |
| Stamp taxes on shares (BKST) | 4,735 | 4,322 |
| Tobacco (GTAO) | 7,468 | 7,909 |
| Alcohol total (MF6V) | 12,432 | 12,545 |
| **Customs duties (FV2H)** | **5,010** | 4,870 |
| VED paid by businesses (EKED) / by households (CDDZ) | 3,502 / 5,529 | 3,322 / 5,040 |
| APD (CWAA) | 4,616 | 4,141 |
| IPT (CWAD) | 9,039 | 8,940 |
| Aggregates levy (MDUQ) | 372 | 363 |
| **Air Travel Organisers' Licence (N3DV)** | **80** | 80 |
| Betting, gaming and lottery (CJQY) | 3,180 | 2,890 |
| **British Transport Police (CY6Z)** | **145** | 145 |
| **Camelot payments to National Lottery Distribution Fund (LIYH)** | **1,713** | 1,713 |
| **DVLA new car registration fees (MVPC)** | **129** | 124 |
| **Immigration skills charge (CSH8)** | **594** | 560 |
| Landfill tax (BKOF) | 676 | 588 |
| **Levy funded bodies receipts (LITK)** | **616** | 577 |
| **Lighthouse dues (DPIH)** | **100** | 89 |
| Rail franchise premia (LITT) | 0 | 0 |
| Soft drinks industry levy (CT9U) | 363 | 330 |
| Digital services tax (FSO4) | 1,013 | 924 |
| Plastic packaging tax (KYFJ) | 264 | 255 |
| **Economic crime levy (KYFR)** | **126** | 124 |
| Climate change levy (LSNT) | 1,740 | 1,842 |
| Environmental levies (AHGP; ROCs, CRC and CfD) | 10,972 | 10,034 |
| Apprenticeship levy (CRSN) | 4,324 | 4,135 |
| **Pension Protection Fund levy (CWR7)** | **38** | 140 |
| **Companies House registration tax (CWUX)** | **252** | 217 |
| **Land Registry registration of title tax (CWV7)** | **492** | 393 |
| **Bank of England levy (JS09)** | **596** | 733 |
| UK ETS auction receipts (FUQ3) | 2,122 | 3,406 |
| **Feed-in Tariffs (L7KK)** | **1,844** | 1,844 |
| **Other taxes on production n.e.s. (FZK6)** | **1,003** | 907 |
| Income tax incl. CGT (LIBR) | 353,458 | 319,591 |
| Corporation tax total (CPRN); of which bank surcharge 1,170; **RPDT 90**; offshore 4,406; EPL 2,612 | 103,097 | 97,478 |
| **Petroleum revenue tax (ACCJ)** | **−443** | −350 |
| Misc. taxes on income and wealth (MF6Z), of which betting and gaming duty 712 | 858 | 816 |
| Bank levy (KIH3) | 1,515 | 1,329 |
| TV licence fee (DH7A) | 3,910 | 3,819 |
| **Miscellaneous other taxes (MF72)**, of which IHT 8,466 (so ~7,976 not itemised) | 16,442 | 15,101 |
| Social contributions (AIIH), of which immigration health surcharge 2,319 | 206,748 | 173,823 |
| Council tax (NMHM) | 50,444 | 47,417 |
| Other local government taxes (AHGR) | −1,081 | −708 |
| **Total taxes and social contributions (AHHY)** | **1,102,318** | 1,012,597 |
| Public sector current receipts (JW2O) | 1,231,271 | 1,140,499 |

Source: [ONS-D](https://www.ons.gov.uk/economy/governmentpublicsectorandtaxes/publicsectorfinance/datasets/appendixdpublicsectorcurrentreceipts). The note defines environmental levies as "Renewable Obligation Certificates, Carbon Reduction Commitments & Contracts For Difference".

**C. HMRC Table 2: every tax HMRC administers, cash, 2025-26 (2024-25), £m** — [HMRC-NS](https://www.gov.uk/government/statistics/hmrc-tax-and-nics-receipts-for-the-uk)
- Total HMRC receipts 937,763 (858,648). Income tax 326,932 (PAYE 278,237; SA 54,071). CGT 24,310. Apprenticeship levy 4,391.
- NICs 200,829: employer Class 1 143,903; employee Class 1 49,404; **SA Class 2 and 4: 2,617 (3,805)**.
- VAT 179,861. CT 95,105 (offshore 2,210). Bank levy 1,442. Bank surcharge 1,170.
- **Diverted Profits Tax 604 (105)**. DST 944. **Residential Property Developer Tax 89 (102)**. EPL 2,564. EGL 41 (749). **Economic Crime Levy 21 (16)**. **PRT −443 (−350)**.
- Fuel duties 24,558. IHT 8,467. Stamp duty shares 4,735. **SDLT 15,159 (13,883)**. **ATED 139 (133)**.
- Tobacco 7,567. Spirits 4,069. Beer 3,461. Wine 4,609. Cider 296. Betting and gaming 3,831.
- APD 4,618. IPT 9,037. Landfill (England and NI only) 623. CCL (including Carbon Price Floor) 1,790. Aggregates 369. SDIL 354. PPT 256.
- **Customs duties 4,972 (4,896)**. Penalties 996.
- Defunct lines: bank payroll tax and Swiss capital tax show [X]/0.
- HMRC notes: DPT figures are "net DPT charges". ECL was "Introduced on 1 April 2022 on businesses falling under anti-money laundering regulations". CCL "From April 2013, includes receipts from Carbon Price Floor". SDLT and landfill tax exclude the devolved Scottish and Welsh taxes — [HMRC-NS](https://www.gov.uk/government/statistics/hmrc-tax-and-nics-receipts-for-the-uk)

**D. Reconciling External Report claim 14 (HMRC 2025-26 receipts), using the HMRC cash table**
- HMRC cash: income tax £326.9bn; NICs £200.8bn; VAT £179.9bn; CT £95.1bn; CGT £24.3bn; fuel duty £24.6bn; SDLT £15.2bn; stamp duty on shares £4.7bn; alcohol £12.4bn (4,069+3,461+4,609+296); tobacco £7.6bn; total £937.8bn — [HMRC-NS](https://www.gov.uk/government/statistics/hmrc-tax-and-nics-receipts-for-the-uk)
- Verdict: **PARTLY RIGHT, mixed bases.** The report's income tax £338.2bn, NICs £202.2bn, VAT £186.9bn, CT £95.4bn, CGT £25.2bn and SDLT £14.8bn match the accrued HMRC Annual Report Trust Statement figures already in our aggregate notes. Its £937.8bn total is the cash bulletin total. Its fuel duty figure of £24.9bn matches neither basis (cash £24.6bn; ONS accrued £24.6bn; OBR £24.6bn). Alcohol £12.4bn and tobacco £7.4bn–£7.6bn are right. (The inference about mixed bases is mine; the figures are sourced.)

### Inferences
- About 30 ONS-classified "taxes" are fees or industry levies that most people would not call taxes. Examples: Land Registry and Companies House fees above cost, Bank of England levy, PPF levy, lighthouse dues, ATOL, British Transport Police charges, the National Lottery good-causes share and Feed-in Tariffs. ONS counts them in the tax burden, which matters for the "hidden tax" framing.
- ONS (£2.1bn) and OBR (£2.1bn) put UK ETS receipts for 2025-26 well below the £2.79bn "auctions" figure in our energy note. That note's figure may be a different year or a gross auction value and should be re-checked.
- The Economic Crime Levy is £126m to ONS but £21m in HMRC cash. This is consistent with HMRC collecting only from firms it supervises, while the FCA and Gambling Commission collect from their own firms. That is my inference; I did not confirm it this session.
- Business rates are £30.3bn in ONS central-government receipts but £33.6bn in the OBR line. The gap probably reflects coverage, such as locally retained rates or NI rates, but I did not verify this.

### Gaps
- OBR's own breakdown of "Other taxes" (£13.6bn) and ONS "Miscellaneous other taxes" excluding IHT (~£8.0bn) is not itemised in either publication. ONS PSF methodology or the National Accounts "Blue Book" tax list would be needed.
- The OBR detailed receipts and devolved xlsx tables were blocked ("No Access" on obr.uk/download), so there are no forecast years for small items.
- I could not confirm which body makes up "levy funded bodies receipts" (£616m). It plausibly includes industry training boards and agricultural levy boards, but this is unverified.

---

## 2. Items NOT already covered in our notes: rate, revenue, payer, route to households

### Takeaway
The most material missing items are:
- the devolved income taxes (Scotland £18.6bn; Wales £3.3bn)
- property transaction taxes and their surcharges (£16.6bn)
- customs duties (£5.0bn)
- self-employed NICs (£2.6bn)
- the National Lottery good-causes share (£1.7bn) and Lottery Duty (£0.95bn)
- NI regional rates (~£0.9bn)

Smaller missing items are ATED, DPT (repealed for periods from 1 January 2026 and replaced by Unassessed Transfer Pricing Profits), RPDT, the Economic Crime Levy, the new statutory gambling levy (~£120m) and the financial-services levies (FCA ~£0.79bn, FSCS £0.25bn, FOS £86m). Most are business-level charges passed into prices. Only the income taxes, NICs, SDLT, council tax premiums and NI domestic rates hit households directly.

### Cited Findings

#### 2.1 Devolved taxes
- **Scottish income tax 2026-27 rates** (non-savings, non-dividend income):

  | Band | Rate | Income range |
  |---|---|---|
  | Starter | 19% | £12,571–£16,537 |
  | Basic | 20% | £16,538–£29,526 |
  | Intermediate | 21% | £29,527–£43,662 |
  | Higher | 42% | £43,663–£75,000 |
  | Advanced | 45% | £75,000–£125,140 |
  | Top | 48% | over £125,140 |

  The personal allowance is reserved to Westminster — [OBR devolved income tax](https://obr.uk/forecasts-in-depth/tax-by-tax-spend-by-spend/devolved-aspects-of-income-tax/)
- Scottish NSND income tax raised **£18.6bn in 2024-25** (+9.0%) — [HMRC Scottish income tax outturn 2024-25](https://www.gov.uk/government/statistics/scottish-income-tax-outturn-statistics-2024-to-2025/scottish-income-tax-outturn-statistics-2024-to-2025)
- **Welsh rates of income tax**: the Welsh Government has set "a 10p rate for each band", so rates stay aligned with England and NI. It cannot change thresholds — [OBR](https://obr.uk/forecasts-in-depth/tax-by-tax-spend-by-spend/devolved-aspects-of-income-tax/). Final WRIT outturn 2024-25: **£3,300m** (+11.2%) — [HMRC Welsh income tax outturn 2024-25](https://www.gov.uk/government/statistics/welsh-income-tax-outturn-statistics-2024-to-2025/welsh-income-tax-outturn-statistics-2024-to-2025)
- **LBTT (Scotland) and LTT (Wales)**:
  - Nil-rate bands: LBTT £145,000; LTT £225,000; SDLT £125,000.
  - Starting rates: 2% LBTT; 2% SDLT; 6% LTT.
  - Top rate 12% for all three, above £750,000 (LBTT) or £1.5m (LTT and SDLT).
  - Every regime has a surcharge of at least 5pp on additional dwellings. LTT has no first-time-buyer relief.
  - Source: [OBR devolved property taxes](https://obr.uk/forecasts-in-depth/tax-by-tax-spend-by-spend/devolved-property-taxes/); [OBR property transaction taxes](https://obr.uk/forecasts-in-depth/tax-by-tax-spend-by-spend/property-transaction-taxes/)
- **LBTT revenue** 2025-26 was a provisional **£952.0m**, against a £1,018.5m forecast. Revenue Scotland collected about £1bn of LBTT plus Scottish Landfill Tax in total — [Scottish Government fiscal framework outturn report 2026](https://www.gov.scot/publications/fiscal-framework-outturn-report-2026/pages/4/); [Revenue Scotland ARA summary 2025-26](https://revenue.scot/news-publications/publications/corporate-documents/annual-report-accounts-2025-26-summary-document) (via search summary; not opened directly).
- **WRA (LTT + LDT)** collected "almost £400 million" in 2025-26 — [Welsh Government press release](https://www.gov.wales/welsh-revenue-authority-collects-almost-400-million-tax-revenue-wales) (via search summary).
- **Landfill taxes 2026-27** (England/NI landfill tax, Scottish Landfill Tax and Welsh LDT all aligned): standard **£130.75/t**, lower **£8.65/t**. Wales also has an "unauthorised disposals" rate of **£196.15/t**. Scotland's ban on biodegradable municipal waste going to landfill is enforced from 1 January 2028 — [OBR devolved landfill taxes](https://obr.uk/forecasts-in-depth/tax-by-tax-spend-by-spend/devolved-landfill-taxes/)
  - Scottish Landfill Tax 2025-26: **£56.0m** — [Revenue Scotland SLfT statistics Q4 2025-26](https://revenue.scot/news-publications/publications/statistics/quarterly-slft-statistics/scottish-landfill-tax-slft-statistics-q4-202526) (via search summary).
  - Welsh LDT 2025-26: **£31.7m** tax due on 896k tonnes — [Welsh Government LDT statistics Jan–Mar 2026](https://www.gov.wales/landfill-disposals-tax-statistics-january-march-2026-html) (via search summary).
- **Scottish Aggregates Tax** "came into effect in April 2026", administered by Revenue Scotland. Rates for 2026-27 are aligned with the UK aggregates levy and are assumed RPI-uprated after that. Revenue grows by "an average of £1.5 million annually" — [OBR devolved aggregates levy](https://obr.uk/forecasts-in-depth/tax-by-tax-spend-by-spend/devolved-aggregates-levy/)
- **Scottish Air Departure Tax**: replaces APD in Scotland **from 1 April 2027**, with a Private Jet Supplement; this was announced in the 2026-27 Scottish Budget. APD continues to apply until then — [Revenue Scotland ADT](https://revenue.scot/taxes/air-departure-tax) (via search summary). The OBR already folds it into its APD line — [OBR-A5](https://assets.publishing.service.gov.uk/media/6ae4a7a9ec36e258a1998484/economic-and-fiscal-outlook-october-2026-web-accessible.pdf)
- **Northern Ireland domestic rates** 2026-27:
  - Domestic regional rate: **0.5559p in the pound** of rateable capital value.
  - Non-domestic regional rate: 30.79p per £ of net annual value. Year ending 31 March 2027 — [Rates (Regional Rates) Order (NI) 2026, SR 2026/19](https://www.legislation.gov.uk/nisr/2026/19/made)
  - The Executive raised the domestic regional rate 5% and the non-domestic rate 3%. That adds 63p a week for a property of average capital value (£123,000). The regional rate is forecast to raise "just over £900m" in 2026-27, of which £130.5m repays RRI borrowing — [DoF NI: Executive agrees regional rate 2026-27](https://www.finance-ni.gov.uk/news/executive-agrees-regional-rate-202627) (via search summary).
  - District rates are added by councils on top, e.g. Newry, Mourne & Down domestic 0.4999p — [DfC district rates 2026-27](https://www.communities-ni.gov.uk/sites/default/files/2026-02/district-rates-2026-2027.pdf) (via search summary).

#### 2.2 Property taxes (England/NI) and enveloped dwellings
- **SDLT residential rates** (from April 2025, unchanged for 2026-27): 0% up to £125k; 2% £125,001–£250k; 5% to £925k; 10% to £1.5m; 12% above.
  - First-time buyers: 0% to £300k, then 5% to £500k; no relief above £500k.
  - **Higher rates for additional dwellings: "usually 5% on top"**.
  - **Non-UK-resident surcharge: 2%**, added on top of any other rates.
  - Source: [GOV.UK SDLT residential rates](https://www.gov.uk/stamp-duty-land-tax/residential-property-rates)
- SDLT receipts (England and NI) **£15.16bn** cash 2025-26 — [HMRC-NS](https://www.gov.uk/government/statistics/hmrc-tax-and-nics-receipts-for-the-uk). UK property transaction taxes **£16.6bn** (2025-26) and **£16.5bn** (2026-27 forecast) — [OBR-A5](https://assets.publishing.service.gov.uk/media/6ae4a7a9ec36e258a1998484/economic-and-fiscal-outlook-october-2026-web-accessible.pdf). The OBR revised its 2026-27 SDLT forecast down £3.2bn since March — [OBR EFO Table 4.2](https://assets.publishing.service.gov.uk/media/6ae4a7a9ec36e258a1998484/economic-and-fiscal-outlook-october-2026-web-accessible.pdf)
- The 2% non-resident SDLT surcharge was introduced in April 2021 — [OBR property transaction taxes](https://obr.uk/forecasts-in-depth/tax-by-tax-spend-by-spend/property-transaction-taxes/)
- **ATED** is an annual tax "payable mainly by companies that own UK residential property valued at more than £500,000". Charges for **1 April 2026 – 31 March 2027**:

  | Property value | Annual charge |
  |---|---|
  | £500k–£1m | £4,600 |
  | £1m–£2m | £9,450 |
  | £2m–£5m | £32,200 |
  | £5m–£10m | £75,450 |
  | £10m–£20m | £151,450 |
  | over £20m | £303,450 |

  2027-28 charges run from £4,750 to £314,050 — [GOV.UK ATED: the basics](https://www.gov.uk/guidance/annual-tax-on-enveloped-dwellings-the-basics). Receipts: **£139m** (2025-26 cash) — [HMRC-NS](https://www.gov.uk/government/statistics/hmrc-tax-and-nics-receipts-for-the-uk). The OBR says "around £100 million a year" and includes ATED in property transaction taxes — [OBR](https://obr.uk/forecasts-in-depth/tax-by-tax-spend-by-spend/property-transaction-taxes/)
- **Council tax premiums (England)**:
  - Long-term empty homes: up to 100% extra (empty 1–5 years), 200% (5–10 years), 300% (over 10 years). The 1-year trigger applies from April 2024.
  - Second homes: up to 100% from 1 April 2025.
  - Both premiums are discretionary for councils — [MHCLG guidance on premiums](https://www.gov.uk/government/publications/long-term-empty-homes-and-second-homes-council-tax-premiums-and-exceptions/guidance-on-the-implementation-of-the-council-tax-premiums-on-long-term-empty-homes-and-second-homes)
  - **347,000 dwellings (1.3%)** were charged a premium in 2026: 170,000 under the empty homes premium (+11.4%) and 176,000 under the second homes premium (+3.6%) — [MHCLG Council Taxbase 2026](https://www.gov.uk/government/statistics/council-taxbase-2026-in-england/local-authority-council-taxbase-in-england-2026)
- **CIL and Section 106**: developer contributions agreed in England in 2018/19 were worth **£7.0bn**. Of that, £4.7bn (67%) was affordable housing. CIL levied by local planning authorities was £830m, plus £200m by the Mayor of London — [MHCLG, Value and Incidence of Developer Contributions 2018/19](https://assets.publishing.service.gov.uk/media/5f2adbdae90e0732dbca7a6b/The_Value_and_Incidence_of_Developer_Contributions_in_England_201819.pdf). CIL guidance was last updated in June 2026 — [GOV.UK CIL guidance](https://www.gov.uk/guidance/community-infrastructure-levy)
- **RPDT**: "applies to the largest property developers on the profits they make from UK residential property development" (introduced 1 April 2022). Receipts were **£89m** in 2025-26 (cash) — [HMRC-NS](https://www.gov.uk/government/statistics/hmrc-tax-and-nics-receipts-for-the-uk). ONS records £90m — [ONS-D](https://www.ons.gov.uk/economy/governmentpublicsectorandtaxes/publicsectorfinance/datasets/appendixdpublicsectorcurrentreceipts)

#### 2.3 National Insurance (self-employed and voluntary) and trusts
- **Class 4 NICs 2026-27**: 6% on profits £12,570–£50,270 and 2% above.
  - **Class 2** is "treated as having been paid" if profits are £7,105 or more. Below that it is voluntary at **£3.65 a week** — [GOV.UK self-employed NI rates](https://www.gov.uk/self-employed-national-insurance-rates)
  - **Class 3** (voluntary) is **£18.40 a week** in 2026-27 — [GOV.UK voluntary NICs rates](https://www.gov.uk/voluntary-national-insurance-contributions/rates)
  - SA Class 2 and 4 receipts were **£2.62bn** in 2025-26, down from £3.81bn in 2024-25 — [HMRC-NS](https://www.gov.uk/government/statistics/hmrc-tax-and-nics-receipts-for-the-uk)
- **Trust taxes**:
  - Most trusts pay no income tax on income up to £500. Discretionary and accumulation trusts then pay the trust rates of **39.35% (dividends) and 45% (other income)**.
  - Trust management expenses are taxed at 10.75% (dividends; 8.75% before 6 April 2026) or 20%.
  - IHT on relevant-property trusts: up to 20% on entry and periodic 10-yearly charges. Pension lump sums paid into trusts are taxed at 45%.
  - Source: [GOV.UK Trusts and taxes](https://www.gov.uk/trusts-taxes)

#### 2.4 Business and international taxes
- **Diverted Profits Tax**: £604m in 2025-26, up from £105m in 2024-25 (net DPT charges, cash) — [HMRC-NS](https://www.gov.uk/government/statistics/hmrc-tax-and-nics-receipts-for-the-uk).
  - "In November 2025 the government announced that DPT will be repealed and replaced by the Unassessed Transfer Pricing Profits (UTPP) rules, which will apply to accounting periods beginning on or after 1 January 2026… [they] form part of the CT regime."
  - More than £10.5bn has been "secured" since 2015-16. About £3.5bn was under consideration in 53 reviews at March 2025.
  - Source: [HMRC Transfer pricing and DPT statistics 2024-25](https://www.gov.uk/government/publications/transfer-pricing-and-diverted-profits-tax-statistics-2024-to-2025/transfer-pricing-and-diverted-profits-tax-statistics-2024-to-2025)
- **Pillar 2 (Multinational top-up tax / domestic top-up tax)**: a top-up tax charged where a group's profits in a jurisdiction are taxed below the **15% minimum rate** — [HMRC policy paper](https://www.gov.uk/government/publications/introduction-of-the-new-multinational-top-up-tax). OBR receipts are included within onshore CT ("National Accounts measure, includes Pillar 2 taxes"); no separate figure is published — [OBR-A5](https://assets.publishing.service.gov.uk/media/6ae4a7a9ec36e258a1998484/economic-and-fiscal-outlook-october-2026-web-accessible.pdf)
- **Petroleum Revenue Tax**: field-based, set at **0% since 1 January 2016** but not abolished, so decommissioning losses can be carried back. Net repayments were **−£443m** in 2025-26 — [OBR oil and gas revenues](https://obr.uk/forecasts-in-depth/tax-by-tax-spend-by-spend/oil-and-gas-revenues/); [HMRC-NS](https://www.gov.uk/government/statistics/hmrc-tax-and-nics-receipts-for-the-uk). Ring-fence CT is 30% and the supplementary charge 10% — [OBR](https://obr.uk/forecasts-in-depth/tax-by-tax-spend-by-spend/oil-and-gas-revenues/)
- **Customs duties** (UK Global Tariff on non-preferential imports): **£4.97bn** cash 2025-26 (£4.90bn 2024-25) — [HMRC-NS](https://www.gov.uk/government/statistics/hmrc-tax-and-nics-receipts-for-the-uk). ONS accrued figure £5.01bn — [ONS-D](https://www.ons.gov.uk/economy/governmentpublicsectorandtaxes/publicsectorfinance/datasets/appendixdpublicsectorcurrentreceipts). HMRC cash receipts rose from £2.96bn (2020-21) to £4.79bn (2021-22) and £5.53bn (2022-23). That is the first full years after the UK left the EU customs union, when duty that had gone to the EU started to be counted as UK receipts. The interpretation is my inference; the figures are from [HMRC-NS](https://www.gov.uk/government/statistics/hmrc-tax-and-nics-receipts-for-the-uk).
- **Import VAT**: of £171bn total VAT in 2024-25, £9bn was "non-postponed accounting import VAT". Postponed VAT accounting (from January 2021) lets traders declare import VAT on their VAT return, so the £9bn understates total VAT on imports — [HMRC Annual UK VAT statistics 2024-25](https://www.gov.uk/government/statistics/value-added-tax-vat-annual-statistics/annual-uk-vat-statistics-2023-to-2024-commentary)
- **Economic Crime Levy** (from 1 April 2026), banded by UK revenue: small (≤£10.2m) pays nothing; Band A (£10.2m–£36m) £10,000; Band B (£36m–£500m) £36,000; Band C (£500m–£1bn) £500,000; **Band D (>£1bn) £1m**. Previously: medium £10,200, large £36,000, very large £500,000 (£250,000 before 2025-26). Due by 30 September — [GOV.UK Pay your ECL](https://www.gov.uk/guidance/pay-your-economic-crime-levy). Receipts: £126m (ONS, 2025-26); £21m HMRC cash — [ONS-D](https://www.ons.gov.uk/economy/governmentpublicsectorandtaxes/publicsectorfinance/datasets/appendixdpublicsectorcurrentreceipts); [HMRC-NS](https://www.gov.uk/government/statistics/hmrc-tax-and-nics-receipts-for-the-uk)
- **Electricity Generator Levy** (completes claim 29): the rate rose from **45% to 55% from 1 July 2026**, announced in a WMS on 21 April 2026. The government also intends to extend EGL past its 2028 end date, which is still to be legislated — [GOV.UK EGL rate increase](https://www.gov.uk/government/publications/increase-in-the-rate-of-the-electricity-generator-levy/amended-rate-of-the-electricity-generator-levy-2026-to-2027). The OBR forecasts £0.6bn in 2026-27 — [OBR-A5](https://assets.publishing.service.gov.uk/media/6ae4a7a9ec36e258a1998484/economic-and-fiscal-outlook-october-2026-web-accessible.pdf). **Claim 29: CONFIRMED.**
- **Climate Change Levy and Carbon Price Support** (completes our energy note's "receipts not found"):
  - CCL main rates from 1 April 2026: electricity £0.00801/kWh; gas £0.00801/kWh; LPG £0.02175/kg. From 1 April 2027 electricity and gas are both £0.00827/kWh.
  - CPS rate (1 April 2016 – 31 March 2028): gas £0.00331/kWh; LPG £0.05280/kg; coal £1.54790/GJ.
  - Source: [GOV.UK CCL rates](https://www.gov.uk/guidance/climate-change-levy-rates)
  - Receipts (CCL including CPF): £1.79bn cash 2025-26 — [HMRC-NS](https://www.gov.uk/government/statistics/hmrc-tax-and-nics-receipts-for-the-uk)
- **UK CBAM**: CBAM rates will be published quarterly "From 1 January 2027" and reflect the UK ETS carbon price — [GOV.UK CBAM rates](https://www.gov.uk/guidance/rates-for-the-carbon-border-adjustment-mechanism-cbam)

#### 2.5 Gambling, lottery and financial-services levies
- **Statutory gambling levy** (from April 2025), charged on the previous year's gross gambling yield:
  - 1.1% online operators and software licences
  - 0.5% land-based casinos and betting
  - 0.2% on-course bookmakers, adult gaming centres and bingo
  - 0.1% family entertainment centres, pool betting, machine technical licences and society lotteries/ELMs
  - The National Lottery is exempt. The levy is collected by the Gambling Commission and split 50% treatment, 30% prevention, 20% research. "This year the levy has raised just under £120 million" — [DCMS Statutory gambling levy](https://www.gov.uk/government/publications/statutory-gambling-levy)
- **National Lottery**:
  - 2025-26 sales were ~£7.93bn. **Good causes received £1,688.66m (21.3%)**, **Lottery Duty £952.19m (12.0%)** and prizes £4,469.75m (56.3%) (provisional) — [Gambling Commission, funds raised for good causes Q4 2025-26](https://www.gamblingcommission.gov.uk/statistics-and-research/publication/funds-raised-for-good-causes-q4-2025-to-2026-official-statistics) (via search summary).
  - ONS classifies the operator's payments to the National Lottery Distribution Fund as a tax: £1,713m in 2025-26 — [ONS-D](https://www.ons.gov.uk/economy/governmentpublicsectorandtaxes/publicsectorfinance/datasets/appendixdpublicsectorcurrentreceipts). Lottery Duty sits within HMRC "betting & gaming" — [GOV.UK Lottery Duty notice 458](https://www.gov.uk/guidance/lottery-duty-excise-notice-458)
- **Horserace Betting Levy**: a statutory levy collected by HBLB "from horseracing bookmakers and the Tote successor company" — [HBLB](https://www.gov.uk/government/organisations/horserace-betting-levy-board). Rate and yield were not found this session.
- **FCA fees, FSCS levy, FOS levy (2026/27)**:
  - FCA annual funding requirement **£788.9m**, or £716.5m payable after a £72.4m offset from retained penalties — [FCA PS26/14](https://www.fca.org.uk/publications/policy-statements/ps26-14-fca-regulated-fees-and-levies-2026-27); [A&O Shearman summary](https://finreg.aoshearman.com/uk-fca-final-regulated-fees-and-levies-for-202627) (via search summary).
  - FSCS annual levy **£247m** (down from £356m); management expenses levy limit £112,972,954 — [FCA PS26/4](https://www.fca.org.uk/publications/policy-statements/ps26-4-fscs-management-expenses-levy-limit-2026-27); [FSCS Outlook May 2026](https://www.fscs.org.uk/globalassets/industry-resources/publications/outlook/may-2026/fscs-outlook-may-2026.pdf) (via search summary).
  - FOS compulsory jurisdiction levy **£86m**; case fee **£680** — [FOS Plans and Budget 2026/27](https://www.financial-ombudsman.org.uk/files/324743/Plans-and-Budget-2026-27-v3.pdf); [A&O Shearman](https://finreg.aoshearman.com/uk-fos-final-plans-and-budget-for-202627) (via search summary).
- **Bank of England levy**: £596m in 2025-26 (£733m in 2024-25), classified by ONS as a tax — [ONS-D](https://www.ons.gov.uk/economy/governmentpublicsectorandtaxes/publicsectorfinance/datasets/appendixdpublicsectorcurrentreceipts)

#### 2.6 Fees and charges ONS counts as taxes, plus motoring charges
- ONS 2025-26 values — [ONS-D](https://www.ons.gov.uk/economy/governmentpublicsectorandtaxes/publicsectorfinance/datasets/appendixdpublicsectorcurrentreceipts):
  - Immigration skills charge £594m
  - Land Registry "registration of title tax" £492m
  - Companies House "registration tax" £252m
  - British Transport Police £145m
  - DVLA new car registration fees £129m
  - Lighthouse dues £100m
  - ATOL £80m
  - PPF levy £38m (down from £140m)
  - Feed-in Tariffs £1,844m
  - Levy-funded bodies £616m
  - "Other taxes on production n.e.s." £1,003m
- **Immigration skills charge**: up 32% from 16 December 2025, to **£1,320 per sponsored worker per year** (large and medium sponsors) and **£480** (small and charitable) — [Lewis Silkin](https://www.lewissilkin.com/insights/2025/10/17/immigration-skills-charge-due-to-rise-32-from-16-december-2025-102lqgo); [NHS Employers](https://www.nhsemployers.org/news/immigration-skills-charge-increase) (secondary).
- **Dartford Crossing (note only)**:

  | Vehicle | One-off / pay-as-you-go | Pre-pay |
  |---|---|---|
  | Car | £3.50 | £2.80 |
  | 2-axle goods vehicle | £4.20 | £3.60 |
  | Over-2-axle vehicle | £8.40 | £7.20 |

  Motorcycles are free. Local residents can pay £25 a year for unlimited crossings — [GOV.UK Dart Charge](https://www.gov.uk/pay-dartford-crossing-charge)
- **MOT**: statutory maximum fee **£54.85 (car)** and £29.65 (standard motorcycle); "You do not pay VAT on the fee" — [GOV.UK MOT costs](https://www.gov.uk/getting-an-mot/mot-test-fees)
- **Water abstraction charges**: the Environment Agency charges application, annual "subsistence" and other fees under its charging scheme. Guidance was updated 20 November 2026 — [GOV.UK water resources charges](https://www.gov.uk/government/publications/water-resources-licences-when-and-how-you-are-charged). Revenue was not found.

### Inferences
- **Council tax premiums**: 347,000 premium-charged dwellings × the £1,868 average bill per dwelling in 2026-27 (from our aggregate notes) gives about £0.65bn a year if every premium were a 100% uplift. A plausible range is £0.4–£0.8bn, since premiums are discretionary and the empty-home rates vary from 100% to 300%. This is my estimate, not an official figure.
- **NI domestic rates**: a home of average capital value (£123,000) pays about **£684 a year** in regional rate (123,000 × 0.5559p), plus district rate. In Newry, Mourne & Down that adds about £615 (×0.4999p), so the total is ~£1,300. These are my calculations from the sourced poundages.
- **Customs duty** is a business tax passed into retail prices, and import VAT is levied on the duty-inclusive value. Households therefore pay VAT on tariffs, much as they pay VAT on fuel duty.
- **DPT's repeal is a relabelling, not an abolition**: equivalent charges now sit inside CT as UTPP. After 2025-26 the DPT line will shrink in HMRC tables and CT will absorb it.
- **The National Lottery** is the clearest "voluntary tax": 33.3p of every £1 of ticket sales (21.3p good causes + 12p duty) goes to public purposes, and ONS counts the good-causes share in the tax burden.
- **Financial-services levies** (FCA £0.79bn + FSCS £0.25bn + FOS £0.09bn + BoE levy £0.6bn + ECL ~£0.13bn ≈ £1.85bn) are business costs, recovered through bank, insurance and investment charges.
- **The implied LTT figure** is WRA "almost £400m" minus LDT £31.7m, so roughly £365m in 2025-26. This is my inference.

### Gaps
- Pillar 2 receipts are not separately published; the OBR includes them in CT.
- The RPDT rate (4% on profits above an allowance, per general knowledge) and the DPT pre-repeal rate were not re-verified this session.
- SDLT 17% corporate/non-natural-person rate and Scottish ADS and Welsh higher-rate surcharges were not verified (gov.scot and gov.wales were not enabled). OBR only says "at least 5pp" for additional dwellings in all three nations.
- Welsh council tax premiums (reported up to 300%) and the Scottish second-homes premium (reported up to 100% from April 2024) were not verified.
- NI domestic-only regional rate yield was not found; ~£900m is the combined domestic and non-domestic figure.
- Revenue was not found for: water abstraction and other EA permit charges, the Horserace Betting Levy, Dartford Crossing, council tax premiums, trust taxes, and Class 3 NICs.
- Scottish Aggregates Tax 2026-27 revenue: the OBR table on its page renders as an image and could not be read.
- 2025-26 Scottish/Welsh income tax outturn is not yet published (due mid-2027); 2024-25 is the latest.
- The Infrastructure Levy (Levelling-up and Regeneration Act 2023) status was not confirmed. It is widely reported as not being taken forward, but I found no primary source this session.
- HFSS rules restrict advertising and promotions; they are not a tax and have no revenue. Nothing official was checked this session.

---

## 3. Classification and master inventory of ALL items

### Takeaway
I classified about 135 items. Categories: **D** = direct tax on households; **I** = indirect tax embedded in prices; **B** = business tax passed through to prices, wages or returns; **C** = compulsory charge or fee (not legally a tax, though ONS may count it); **S** = stealth mechanism.

By value, the household burden is dominated by visible direct taxes (income tax, NICs, council tax ≈ £585bn). The embedded indirect taxes and pass-throughs (VAT, excise, business rates, employer NICs, levies) are the "hidden" layer, worth well over £400bn. The invisible stealth mechanisms (frozen thresholds) add tens of billions a year without any rate change.

### Cited Findings

#### Master inventory

**Columns.** Category: D/I/B/C/S as above. Visibility: **Visible** = shown on a bill or payslip; **Partly** = shown somewhere but not prominently; **Embedded** = inside a price; **Invisible** = no point of display.

**Revenue figures** are 2025-26 unless stated. "OBR" = [OBR-A5](https://assets.publishing.service.gov.uk/media/6ae4a7a9ec36e258a1998484/economic-and-fiscal-outlook-october-2026-web-accessible.pdf); "ONS" = [ONS-D](https://www.ons.gov.uk/economy/governmentpublicsectorandtaxes/publicsectorfinance/datasets/appendixdpublicsectorcurrentreceipts); "HMRC" = [HMRC-NS](https://www.gov.uk/government/statistics/hmrc-tax-and-nics-receipts-for-the-uk).

**Rate sources.** "(notes: file)" means the rate is sourced in that existing topic note.

**Status.** E = enacted; P = proposed or announced but not yet in force.

##### Personal and direct taxes

| # | Name | Cat. | Visibility | 2026-27 rate | Latest revenue £bn (year) | Source |
|---|---|---|---|---|---|---|
| 1 | Income tax (rUK) | D | Visible (payslip) | 20/40/45%; PA £12,570 (notes: stealth) | 329.3 (OBR) | OBR |
| 2 | Scottish income tax | D | Visible | 19/20/21/42/45/48% | 18.6 NSND (2024-25) | [HMRC](https://www.gov.uk/government/statistics/scottish-income-tax-outturn-statistics-2024-to-2025/scottish-income-tax-outturn-statistics-2024-to-2025) |
| 3 | Welsh rates of income tax | D | Visible | 10p per band (aligned with England) | 3.30 (2024-25) | [HMRC](https://www.gov.uk/government/statistics/welsh-income-tax-outturn-statistics-2024-to-2025/welsh-income-tax-outturn-statistics-2024-to-2025) |
| 4 | Employee Class 1 NICs | D | Visible | 8% / 2% (notes: stealth) | 49.4 (HMRC cash) | HMRC |
| 5 | Class 2 NICs (voluntary) | D | Partly | £3.65/wk voluntary; treated as paid at £7,105+ | in 2.62 (SA NIC2 and 4) | [GOV.UK](https://www.gov.uk/self-employed-national-insurance-rates) |
| 6 | Class 3 NICs (voluntary) | D | Partly | £18.40/wk | n/f | [GOV.UK](https://www.gov.uk/voluntary-national-insurance-contributions/rates) |
| 7 | Class 4 NICs | D | Visible (SA return) | 6% / 2% | 2.62 with Class 2 | HMRC |
| 8 | Capital gains tax | D | Partly | 18%/24% (notes: stealth) | 24.3 (OBR) | OBR |
| 9 | Dividend tax | D | Partly | 10.75/35.75/39.35% (notes: stealth) | in income tax | OBR |
| 10 | Savings and property income tax (+2pp Apr 2027) | D/S | Partly | 20/40/45% → 22/42/47% (E, Apr 2027) (notes: stealth) | in income tax | (notes) |
| 11 | Trust income tax | D | Partly | 45% / 39.35% dividends; £500 nil | n/f | [GOV.UK](https://www.gov.uk/trusts-taxes) |
| 12 | Inheritance tax (including trust charges) | D | Partly | 40%; NRB £325k frozen; trusts 20% entry / ≤6% 10-yearly | 8.5 (OBR) | OBR |
| 13 | HICBC | D/S | Partly | 1% per £200 over £60k (notes: stealth) | n/f | (notes) |
| 14 | Student loan repayments (Plan 2) | S (C) | Visible | 9% over £29,385 (notes: stealth) | n/a | (notes) |

##### Property and local taxes

| # | Name | Cat. | Visibility | 2026-27 rate | Latest revenue £bn (year) | Source |
|---|---|---|---|---|---|---|
| 15 | Council tax (England, Scotland, Wales) | D | Visible (bill) | Band D £2,392 England (notes: aggregate) | 50.4 (OBR) | OBR |
| 16 | Council tax empty-home premium | D | Visible | up to +100/200/300% | est. 0.2–0.4 (my estimate) | [MHCLG](https://www.gov.uk/government/statistics/council-taxbase-2026-in-england/local-authority-council-taxbase-in-england-2026) |
| 17 | Council tax second-home premium | D | Visible | up to +100% (from Apr 2025) | est. 0.2–0.4 (my estimate) | [MHCLG](https://www.gov.uk/government/publications/long-term-empty-homes-and-second-homes-council-tax-premiums-and-exceptions/guidance-on-the-implementation-of-the-council-tax-premiums-on-long-term-empty-homes-and-second-homes) |
| 18 | High Value Council Tax Surcharge (P, Apr 2028) | D | Visible | £2m+ homes (notes: stealth) | n/a | [GOV.UK](https://www.gov.uk/government/publications/high-value-council-tax-surcharge-on-residential-properties) |
| 19 | NI domestic rates (regional + district) | D | Visible | 0.5559p/£ capital value + district | ~0.9 regional rate, all classes (2026-27 f) | [legislation.gov.uk](https://www.legislation.gov.uk/nisr/2026/19/made) |
| 20 | SDLT (England and NI) | D | Visible (completion statement) | 0/2/5/10/12% | 15.16 (HMRC cash) | [GOV.UK](https://www.gov.uk/stamp-duty-land-tax/residential-property-rates) |
| 21 | SDLT higher rates, additional dwellings | D | Visible | +5pp | in SDLT | [GOV.UK](https://www.gov.uk/stamp-duty-land-tax/residential-property-rates) |
| 22 | SDLT non-resident surcharge | D | Visible | +2pp | in SDLT | [GOV.UK](https://www.gov.uk/stamp-duty-land-tax/residential-property-rates) |
| 23 | LBTT (Scotland) | D | Visible | nil £145k; 2%…12% above £750k | 0.95 (provisional) | [OBR](https://obr.uk/forecasts-in-depth/tax-by-tax-spend-by-spend/devolved-property-taxes/); [gov.scot](https://www.gov.scot/publications/fiscal-framework-outturn-report-2026/pages/4/) |
| 24 | LTT (Wales) | D | Visible | nil £225k; 6%…12% above £1.5m | ~0.37 (inferred) | [OBR](https://obr.uk/forecasts-in-depth/tax-by-tax-spend-by-spend/devolved-property-taxes/) |
| 25 | ATED | B | Invisible to most | £4,600–£303,450 a year | 0.139 (HMRC) | [GOV.UK](https://www.gov.uk/guidance/annual-tax-on-enveloped-dwellings-the-basics) |
| 26 | Residential Property Developer Tax | B | Embedded (house prices) | 4% over allowance (unverified) | 0.089 (HMRC) | HMRC |
| 27 | Building Safety Levy | B | Embedded | £/m² by council (notes: business) | n/a (from Oct 2026) | (notes) |
| 28 | CIL / Section 106 | C (B) | Embedded (land and house prices) | CIL £/m² set locally | £7.0bn agreed (2018/19); CIL £1.03bn | [MHCLG](https://assets.publishing.service.gov.uk/media/5f2adbdae90e0732dbca7a6b/The_Value_and_Incidence_of_Developer_Contributions_in_England_201819.pdf) |

##### Consumption taxes and duties

| # | Name | Cat. | Visibility | 2026-27 rate | Latest revenue £bn (year) | Source |
|---|---|---|---|---|---|---|
| 29 | VAT (domestic) | I | Partly (receipts) | 20/5/0% (notes: product) | 180.3 (OBR) | OBR |
| 30 | Import VAT | I | Embedded | 20% of duty-inclusive value | ≥9 non-postponed (2024-25) | [HMRC VAT stats](https://www.gov.uk/government/statistics/value-added-tax-vat-annual-statistics/annual-uk-vat-statistics-2023-to-2024-commentary) |
| 31 | VAT on domestic energy | I | Visible (bill) | electricity 0% (temporary), gas 5% (notes: energy) | in VAT | (notes) |
| 32 | VAT on private school fees | I | Visible (invoice) | 20% (notes: product) | ~1.5 (2025-26 f) | (notes) |
| 33 | VAT on digital services/streaming | I | Embedded | 20% (notes: media) | in VAT | (notes) |
| 34 | VAT on fuel (including on duty) | I | Embedded | 20% (notes: transport) | in VAT | (notes) |
| 35 | VAT on EV public charging | I | Embedded | 20% (notes: transport) | in VAT | (notes) |
| 36 | Customs duties (UK Global Tariff) | B/I | Embedded | varies by commodity | 4.97 (HMRC cash) | HMRC |
| 37 | Fuel duty | I | Embedded (partly on pump displays) | 52.95p/l (notes: transport) | 24.6 (OBR) | OBR |
| 38 | Alcohol duty | I | Embedded | per litre of alcohol (notes: product) | 12.4 (OBR) | OBR |
| 39 | Tobacco duty | I | Embedded | 16.5% + £394.09/1,000 cigs (notes: product) | 7.5 (OBR) | OBR |
| 40 | Vaping Products Duty (from 1 Oct 2026) | I | Embedded | £2.20/10ml (notes: product) | ~0.2 (2026-27 f) | (notes) |
| 41 | Soft Drinks Industry Levy | I | Embedded | per litre, two bands (notes: product, disputed) | 0.354 (HMRC) | HMRC |
| 42 | Insurance Premium Tax | I | Partly (some schedules) | 12% / 20% | 9.0 (OBR) | OBR |
| 43 | Air Passenger Duty | I | Partly (ticket breakdown) | £15–£1,141 (notes: transport) | 4.6 (OBR) | OBR |
| 44 | Scottish Air Departure Tax (P, 1 Apr 2027) | I | Partly | rates to be set | n/a | [Revenue Scotland](https://revenue.scot/taxes/air-departure-tax) |
| 45 | VED (standard, first-year) | D | Visible | £200 standard (notes: transport) | 8.9 (OBR) | OBR |
| 46 | VED Expensive Car Supplement | D | Visible | £440 (notes: transport) | in VED | (notes) |
| 47 | eVED pay-per-mile (P, 2028) | D | Visible | 3p/mile BEV (notes: transport) | n/a | (notes) |
| 48 | Company car BIK | D | Partly (P11D) | BEV 4% (notes: transport) | in income tax | (notes) |

##### Gambling and lottery

| # | Name | Cat. | Visibility | 2026-27 rate | Latest revenue £bn (year) | Source |
|---|---|---|---|---|---|---|
| 49 | Remote Gaming Duty | B | Embedded (odds, RTP) | 40% (notes: product) | in 3.83 betting and gaming | HMRC |
| 50 | General Betting Duty | B | Embedded | 15% (remote 25% from Apr 2027) (notes: product) | in 3.83 | HMRC |
| 51 | Machine Games Duty | B | Embedded | 20% / 25% (notes: product) | in 3.83 | HMRC |
| 52 | Bingo Duty (abolished 1 Apr 2026) | B | — | 0% | n/a | (notes) |
| 53 | Lottery Duty | I | Invisible | 12% of sales | 0.95 (2025-26) | [Gambling Commission](https://www.gamblingcommission.gov.uk/statistics-and-research/publication/funds-raised-for-good-causes-q4-2025-to-2026-official-statistics) |
| 54 | National Lottery good-causes share ("voluntary tax") | C (ONS: tax) | Invisible | ~21% of sales | 1.71 (ONS) / 1.69 | ONS |
| 55 | Statutory gambling levy | B | Invisible | 0.1–1.1% of GGY | ~0.12 | [DCMS](https://www.gov.uk/government/publications/statutory-gambling-levy) |
| 56 | Horserace Betting Levy | B | Invisible | n/f | n/f | [HBLB](https://www.gov.uk/government/organisations/horserace-betting-levy-board) |

##### Environmental, packaging and energy levies

| # | Name | Cat. | Visibility | 2026-27 rate | Latest revenue £bn (year) | Source |
|---|---|---|---|---|---|---|
| 57 | Plastic Packaging Tax | B | Embedded | £228.82/t (notes: product) | 0.256 (HMRC) | HMRC |
| 58 | Packaging EPR fees | C (B) | Embedded | material fees (notes: product) | ~1.56 (2026-27 f) | (notes) |
| 59 | Deposit Return Scheme (from Oct 2027) | C | Visible | 20p refundable deposit (notes: product) | n/a | (notes) |
| 60 | Carrier bag charge | C | Visible | 10p minimum (notes, unverified) | n/a (retained by retailers) | (notes) |
| 61 | Landfill Tax (England and NI) | B | Embedded (council tax, bins) | £130.75 / £8.65 per t | 0.623 (HMRC) | [OBR](https://obr.uk/forecasts-in-depth/tax-by-tax-spend-by-spend/devolved-landfill-taxes/) |
| 62 | Scottish Landfill Tax | B | Embedded | £130.75 / £8.65 per t | 0.056 | [Revenue Scotland](https://revenue.scot/news-publications/publications/statistics/quarterly-slft-statistics/scottish-landfill-tax-slft-statistics-q4-202526) |
| 63 | Welsh Landfill Disposals Tax | B | Embedded | £130.75 / £8.65; unauthorised £196.15 per t | 0.032 | [gov.wales](https://www.gov.wales/landfill-disposals-tax-statistics-january-march-2026-html) |
| 64 | Aggregates Levy (rUK) | B | Embedded | £2.16/t (notes: product) | 0.369 (HMRC) | HMRC |
| 65 | Scottish Aggregates Tax (from Apr 2026) | B | Embedded | aligned with UK levy | small (~£1.5m a year growth; level n/f) | [OBR](https://obr.uk/forecasts-in-depth/tax-by-tax-spend-by-spend/devolved-aggregates-levy/) |
| 66 | Climate Change Levy | B | Partly (business bills) | £0.00801/kWh electricity and gas | 1.79 incl. CPS (HMRC) | [GOV.UK](https://www.gov.uk/guidance/climate-change-levy-rates) |
| 67 | Carbon Price Support | B | Embedded (wholesale power) | £0.00331/kWh gas (≈£18/tCO2) | in CCL line | [GOV.UK](https://www.gov.uk/guidance/climate-change-levy-rates) |
| 68 | UK ETS | B | Embedded | market price (notes: energy) | 2.1 (OBR/ONS); 2.8 (2026-27 f) | OBR |
| 69 | UK CBAM (from 1 Jan 2027) | B | Embedded | quarterly, ETS-linked | n/a | [GOV.UK](https://www.gov.uk/guidance/rates-for-the-carbon-border-adjustment-mechanism-cbam) |
| 70 | Renewables Obligation | B | Partly (cap breakdown) | buy-out £69.34/ROC (notes: energy) | in 13.7 env. levies (OBR); 10.97 RO+CfD (ONS) | OBR/ONS |
| 71 | Contracts for Difference levy | B | Partly | cut, possibly to zero, from Nov 2026 (notes: energy) | ~1.1 (2026-27) | (notes) |
| 72 | Feed-in Tariffs levy | B | Partly | n/f | 1.84 (ONS) | ONS |
| 73 | Capacity Market levy | B | Partly | n/f | ~2.8 (2026-27) (notes) | (notes) |
| 74 | Warm Home Discount levy | B | Partly | £150 rebate (notes) | ~1.2 (2026-27) | (notes) |
| 75 | ECO4 / GB Insulation Scheme | B | Partly | ~£0 now (notes) | n/a | (notes) |
| 76 | Nuclear RAB (Sizewell C) levy | B | Partly | ~£4 a household, rising (notes) | 0.3 | (notes) |
| 77 | Hydrogen levy | B | — | £0 (not introduced) | 0 | (notes) |
| 78 | AAHEDC / Green Gas Levy / BSUoS | B | Embedded | n/f | n/f | (notes) |
| 79 | Electricity Generator Levy | B | Embedded | 45% → **55% from 1 Jul 2026** | 0.041 cash; 0.6 (2026-27 f) | [GOV.UK](https://www.gov.uk/government/publications/increase-in-the-rate-of-the-electricity-generator-levy/amended-rate-of-the-electricity-generator-levy-2026-to-2027) |
| 80 | Energy Profits Levy | B | Embedded / weak | 38% | 2.8 (OBR) | OBR |
| 81 | Petroleum Revenue Tax | B | — | 0% (repayments only) | −0.44 (HMRC) | [OBR](https://obr.uk/forecasts-in-depth/tax-by-tax-spend-by-spend/oil-and-gas-revenues/) |
| 82 | Ring-fence CT + supplementary charge | B | — | 30% + 10% | 1.8 offshore CT (OBR) | OBR |
| 83 | Water bills (no government levy) | C | Visible | avg £639 (notes: energy) | n/a | (notes) |
| 84 | EA water abstraction charges | C (B) | Embedded (water bills) | EA charging scheme | n/f | [GOV.UK](https://www.gov.uk/government/publications/water-resources-licences-when-and-how-you-are-charged) |

##### Business taxes passed through

| # | Name | Cat. | Visibility | 2026-27 rate | Latest revenue £bn (year) | Source |
|---|---|---|---|---|---|---|
| 85 | Employer NICs | B | Invisible (some payslips show it) | 15% over £5,000 (notes: business) | 143.9 (HMRC cash) | HMRC |
| 86 | Apprenticeship Levy | B | Invisible | 0.5% of pay bill over £3m | 4.3 (OBR) | OBR |
| 87 | Immigration Skills Charge | C (ONS: tax) | Invisible | £1,320 / £480 per worker per year | 0.594 (ONS) | ONS |
| 88 | Business rates (England, Scotland, Wales, NI non-domestic) | B | Embedded (rents, prices) | 38.2p–50.8p England (notes: business) | 33.6 (OBR) | OBR |
| 89 | Corporation tax | B | Invisible | 25% / 19% | 98.3 (OBR) | OBR |
| 90 | Pillar 2 (MTT / DTT) | B | Invisible | 15% minimum ETR | in CT (n/f) | [HMRC](https://www.gov.uk/government/publications/introduction-of-the-new-multinational-top-up-tax) |
| 91 | Diverted Profits Tax → UTPP (from 1 Jan 2026) | B | Invisible | (absorbed into CT) | 0.604 (HMRC) | [HMRC](https://www.gov.uk/government/publications/transfer-pricing-and-diverted-profits-tax-statistics-2024-to-2025/transfer-pricing-and-diverted-profits-tax-statistics-2024-to-2025) |
| 92 | Digital Services Tax | B | Embedded | 2% (notes: media) | 0.9 (OBR) | OBR |
| 93 | Bank levy | B | Embedded | balance-sheet rates (notes: business) | 1.5 (OBR) | OBR |
| 94 | Bank surcharge | B | Embedded | 3% (notes: business) | 1.2 (OBR) | OBR |
| 95 | Bank of England levy | C (ONS: tax) | Embedded | n/f | 0.596 (ONS) | ONS |
| 96 | Economic Crime Levy | B | Embedded | £0 / £10k / £36k / £500k / £1m by band | 0.126 (ONS) | [GOV.UK](https://www.gov.uk/guidance/pay-your-economic-crime-levy) |
| 97 | FCA periodic fees | C | Embedded | AFR £788.9m | 0.79 (2026/27) | [FCA PS26/14](https://www.fca.org.uk/publications/policy-statements/ps26-14-fca-regulated-fees-and-levies-2026-27) |
| 98 | FSCS levy | C | Embedded | £247m levy | 0.247 (2026/27) | [FSCS](https://www.fscs.org.uk/globalassets/industry-resources/publications/outlook/may-2026/fscs-outlook-may-2026.pdf) |
| 99 | FOS levy and case fees | C | Embedded | £86m levy; £680 per case | 0.086 + fees (2026/27) | [FOS](https://www.financial-ombudsman.org.uk/files/324743/Plans-and-Budget-2026-27-v3.pdf) |
| 100 | Pension Protection Fund levy | C (ONS: tax) | Embedded (pension costs) | n/f | 0.038 (ONS) | ONS |
| 101 | Stamp duty / SDRT on shares | B/D | Partly (contract notes) | 0.5% | 4.7 (OBR) | OBR |
| 102 | VPAG pharma clawback | B | Embedded | 14.5% + 1% (notes: business) | n/a | (notes) |
| 103 | Ofcom / Online Safety Act fees | C | Embedded | tariff on qualifying worldwide revenue (notes: media) | n/f | (notes) |
| 104 | Levy-funded bodies (e.g. training boards; unverified) | C (ONS: tax) | Embedded | n/f | 0.616 (ONS) | ONS |
| 105 | Lighthouse dues | C (ONS: tax) | Embedded | n/f | 0.100 (ONS) | ONS |
| 106 | British Transport Police charges | C (ONS: tax) | Embedded (rail fares) | n/f | 0.145 (ONS) | ONS |
| 107 | ATOL protection contribution | C (ONS: tax) | Embedded (package holidays) | n/f | 0.080 (ONS) | ONS |
| 108 | "Other taxes on production n.e.s." | mixed | Invisible | — | 1.0 (ONS) | ONS |
| 109 | Misc. other taxes excluding IHT (unitemised) | mixed | Invisible | — | ~8.0 (ONS, derived) | ONS |

##### Charges and fees on individuals

| # | Name | Cat. | Visibility | 2026-27 rate | Latest revenue £bn (year) | Source |
|---|---|---|---|---|---|---|
| 110 | TV licence fee | D (ONS: tax) | Visible | £180 (notes: media) | 3.9 (OBR) | OBR |
| 111 | BBC licence extended to streaming subscribers (P) | D | — | reported; not decided (notes: media) | n/a | (notes) |
| 112 | Universal household BBC levy (floated) | D | — | not recommended (notes: media) | n/a | (notes) |
| 113 | 5% streamer levy (rejected) | B | — | n/a | n/a | (notes) |
| 114 | Immigration Health Surcharge | C (ONS: social contribution) | Visible | £1,035 a year (notes: business) | 2.32 (ONS) | ONS |
| 115 | Visa, nationality and passport fees | C | Visible | e.g. passport ~£102 (notes: business) | ~3.0 visa income (2024-25) | (notes) |
| 116 | ETA (visitor fee) | C | Visible | £20 (notes: transport) | n/f | (notes) |
| 117 | Prescription charge (England) | C | Visible | £9.90 (notes: business) | n/f | (notes) |
| 118 | Court and probate fees | C | Visible | divorce £628 (notes: business) | n/f | (notes) |
| 119 | Companies House fees | C (ONS: tax) | Visible | n/f | 0.252 (ONS) | ONS |
| 120 | HM Land Registry fees | C (ONS: tax) | Partly (conveyancing bill) | n/f | 0.492 (ONS) | ONS |
| 121 | DVLA first-registration fee | C (ONS: tax) | Embedded (new-car price) | n/f | 0.129 (ONS) | ONS |
| 122 | MOT (statutory price cap) | C | Visible | max £54.85 car; no VAT | n/a (garage income) | [GOV.UK](https://www.gov.uk/getting-an-mot/mot-test-fees) |
| 123 | Dartford Crossing charge (note only) | C | Visible | £3.50 car (£2.80 pre-pay) | n/f | [GOV.UK](https://www.gov.uk/pay-dartford-crossing-charge) |
| 124 | Local road charges (Congestion Charge, ULEZ, CAZs, tolls) | C | Visible | local (notes: transport) | n/f | (notes) |
| 125 | Visitor levies (Edinburgh, Glasgow, Wales, England P) | I | Partly | 5% Edinburgh/Glasgow; £1.30/night Wales (notes: transport) | n/f | (notes) |
| 126 | Rail and bus fares (zero-rated; not a tax) | — | — | fares frozen; bus £3 cap (notes) | n/a | (notes) |

##### Stealth mechanisms

| # | Name | Cat. | Visibility | 2026-27 rate | Latest revenue £bn (year) | Source |
|---|---|---|---|---|---|---|
| 127 | Threshold freezes (PA, HRT, NICs) to 2031 | S | Invisible | frozen (notes: stealth) | ~55.5 by 2030-31 | (notes) |
| 128 | Additional-rate threshold cut to £125,140 | S | Invisible | frozen | n/f | (notes) |
| 129 | £100k PA taper (60%+ marginal rate) | S | Invisible | 62% effective marginal rate (notes: stealth) | n/f | (notes) |
| 130 | £100k childcare cliff | S | Invisible | loss of TFC and 30 hours | n/f | (notes) |
| 131 | IHT NRB / RNRB freeze; APR/BPR cap; pensions into IHT (Apr 2027) | S | Invisible | £325k / £175k frozen (notes) | in IHT | (notes) |
| 132 | Dividend and savings rate rises | S/D | Partly | +2pp (notes) | ~1.2 (dividends) | (notes) |
| 133 | Salary-sacrifice NIC cap (P, Apr 2029) | S | Invisible | £2,000 | 4.7 (2029-30) | (notes) |
| 134 | Fuel duty "temporary" 5p cut / freeze (relief, not a tax) | — | — | freeze to Jul 2027 | cost £139bn cumulative since 2010 | [OBR EFO](https://assets.publishing.service.gov.uk/media/6ae4a7a9ec36e258a1998484/economic-and-fiscal-outlook-october-2026-web-accessible.pdf) |
| 135 | HMRC penalties | — | — | — | 1.0 (HMRC) | HMRC |

### Inferences
- **About 30 items in this inventory were not in our notes before this sweep.** The biggest are:
  - Scottish income tax (£18.6bn)
  - SDLT / LBTT / LTT (£16.6bn)
  - customs duties (£5.0bn)
  - WRIT (£3.3bn)
  - SA Class 2 and 4 NICs (£2.6bn)
  - National Lottery good causes plus Lottery Duty (£2.6bn)
  - Feed-in Tariffs (£1.8bn)
  - NI regional rates (~£0.9bn)
  - FCA fees (£0.8bn)
  - Bank of England levy, immigration skills charge, levy-funded bodies, Land Registry (£0.5–0.6bn each)
- **Visibility pattern.** Taxes paid directly by households are mostly visible: income tax, NICs, council tax, SDLT, VED, the TV licence and NI rates. Almost everything levied on businesses is embedded or invisible, even when ONS classifies it as a tax.
- **The "C (ONS: tax)" items are a definitional grey zone.** A site arguing "hidden taxes" can cite ONS classification to count them, but should say that legally they are fees.

### Gaps
- Revenue is missing for the items marked n/f (Class 3 NICs, trusts, Horserace Betting Levy, Dartford, water abstraction, the separate FiT/AAHEDC/BSUoS rates, Pillar 2 and others).
- 2026-27 forecast revenue for most small items (OBR detailed tables) could not be downloaded because obr.uk downloads returned "No Access".
- Figures marked "via search summary" (Revenue Scotland, WRA, DoF NI, FCA, FSCS, FOS, Gambling Commission) come from the official hosts' documents as summarised by search. I did not open them directly because those hosts were not enabled. Check them before publishing.
