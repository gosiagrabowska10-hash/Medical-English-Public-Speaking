# Growth workspace: The Medical Speaking Academy

**25 December 2026.** Prepared by Claude (AI) for the Academy Owner.

This folder is kept in the repository branch `growth/technical-fixes` (Owner decision B-8 b, 25 December 2026). Nothing was published, deployed, purchased or sent, and nothing was merged into `main`.

**Start with:**
1. `00_BASELINE_AUDIT.md`: the audit.
2. `DECISIONS_LOG.md`: the Owner decisions of 25 December 2026, including the **topic split with Doctor Speaker Lab** (B-3).
3. `DECYZJE_WLASCICIELA_B1-B8_pl.md`: the decision pack, with corrected wording proposals for G-01 (Polish).
4. `patches/README.md`: the technical patch, applied in this branch.

## Status of the 18 requested deliverables

All 18 exist. **All are drafts for Owner review; none is approved.** The Owner decisions B-1 to B-8 of 25 December 2026 are recorded in `DECISIONS_LOG.md`. B-3 was refined the same day: **split by topic**. The content plan covers only Academy topics; Doctor Speaker Lab keeps the topics of its 14 approved guides.

| # | File | Status | Still needs |
|---|---|---|---|
| 1 | `GLOBAL_GROWTH_STRATEGY.md` | Draft | Approval of additions P1–P3 |
| 2 | `SEO_AUDIT.md` | Baseline | Re-crawl after the patch and G-01 |
| 3 | `KEYWORD_RESEARCH.csv` | Intent map; Academy clusters A1–A5 added, Doctor Speaker Lab topics marked (B-3) | Volumes from Keyword Planner, Search Console and Bing |
| 4 | `AI_SEARCH_DISCOVERABILITY.md` | Baseline and plan | — (B-7 A decided) |
| 5 | `AI_RECOMMENDATION_BENCHMARK.md` | Protocol | A live site; first run |
| 6 | `BRAND_ENTITY_GUIDE.md` | Draft | Owner facts (`[[OWNER]]`); a logo file |
| 7 | `COMPETITOR_ANALYSIS.md` | Baseline | Quarterly refresh |
| 8 | `LANDING_PAGE_ARCHITECTURE.md` | Draft; Academy clusters A1–A5 | Lesson approvals per cluster |
| 9 | `LEAD_GENERATION_STRATEGY.md` | Draft | E-mail platform choice; adviser (PC-02 to PC-06) |
| 10 | `LEAD_SCORING_MODEL.md` | Proposal | Adviser check on profiling (PC-06) |
| 11 | `EMAIL_NURTURE_SEQUENCES.md` | Draft outlines | E-mail platform; approved lessons; sender details |
| 12 | `PAID_ADVERTISING_STRATEGY.md` | Plan only | Sales gate 36/36; budget approval |
| 13 | `AD_POLICY_COMPLIANCE_REGISTER.md` | Working register | LinkedIn and Meta pages read directly before use |
| 14 | `CONTENT_CALENDAR_12_MONTHS.csv` | Draft plan, Academy topics only | Lesson approvals; additions P1–P3 |
| 15 | `ANALYTICS_AND_ATTRIBUTION.md` | Draft | Analytics tool choice; adviser (PC-02) |
| 16 | `INTERNATIONAL_EXPANSION_PLAN.md` | Framework | Data; adviser answers per market |
| 17 | `GROWTH_KPI_DASHBOARD_SPEC.md` | Specification | 4 weeks of real data for targets |
| 18 | `90_DAY_IMPLEMENTATION_ROADMAP.md` | Proposal | Owner approval of Day 0 |

## Other files

- `DECYZJE_WLASCICIELA_B1-B8_pl.md`: decision pack (Polish).
- `DECISIONS_LOG.md`: dated Owner decisions.
- `patches/README.md`: what the technical patch changed and how it was tested. The patch itself is applied in this branch.

## Evidence

- `evidence/rendered-pages.json`: rendered crawl of 24 URLs from a local production build of commit `8817f5d`.
- `evidence/ux-check.json`: mobile and desktop layout, timing and axe results for 7 pages.
- `evidence/rendered-pages-patched.json`, `evidence/ux-check-patched.json`: the same checks on the scratch build with the patch.

## Labels used in all files

| Label | Meaning |
|---|---|
| [V] | verified in this audit |
| [R] | recorded in the Owner's planning records; reconfirm before acting |
| [O] | official page read directly on 25 Dec 2026 |
| [W] | web search summary; page not opened |
| [A] | assumption |
| [Rec] | recommendation |
