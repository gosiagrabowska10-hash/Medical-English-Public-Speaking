# Owner decisions log: growth programme

Decisions are recorded with their date. The documents in this folder are still drafts; only the decisions below are approved.

## 25 December 2026: decisions B-1 to B-8

Owner decision: the recommendations in `DECYZJE_WLASCICIELA_B1-B8_pl.md` are accepted.

| ID | Decision | Meaning | Follow-up |
|---|---|---|---|
| B-1 | (a) Keep the tagline and programme name | "Your Expertise Deserves to Be Heard." and "Medical Public Speaking Professional Programme" stay | None now; the brief's tagline is not adopted |
| B-2 | (a) Public speaking only | No clinical or patient communication, no live institutional workshops, no AI simulation; keyword cluster K9 is out of scope | G-01 wording without AI, instructors or live sessions |
| B-3 | (a) Different buyers and searches for the Academy and Doctor Speaker Lab | See the **open issue** below | Revised split needed before any content work |
| B-4 | (b) EU analytics tool without cookies at the start; GA4 only before the first paid campaign | Tool not chosen yet | Shortlist with current prices; adviser on consent (PC-02) |
| B-5 | (b) Marketing e-mail platform, data stored in the EU | Platform not chosen yet | Shortlist; adviser (PC-03, PC-04) |
| B-6 | (b) Institutional offer later (after 36/36 and a data processing agreement template) | Until then one line on the contact page | Part of G-01 wording |
| B-7 | A: open crawler policy | Search and training crawlers allowed; private areas stay disallowed; Search generative AI control stays on "Include" | The current `robots.ts` (with the technical patch) already implements this; no further change |
| B-8 | (b) Branch with the technical patch and the `docs/growth/` folder | Branch `growth/technical-fixes`; no merge to `main` without a separate decision | G-01 and G-08 in the repository need a separate approval (B-8 c) |

## Open issue: B-3 and the Doctor Speaker Lab guides

Found on 25 December 2026, after the decision.

**Facts [R]:**
- Doctor Speaker Lab has 14 search guides in draft. Their text was approved on 22 December 2026 (decisions SEO-1, SEO-2, SEO-3, SEO-5). None is published.
- They target the same questions as the Academy's planned clusters.

| Doctor Speaker Lab guide | Academy cluster it overlaps |
|---|---|
| 01 Answering questions after a medical conference talk | K2 |
| 02 Giving a presentation at a medical conference | K1 |
| 03 Structuring a short medical conference talk | K1 |
| 04 Starting a medical presentation | K1 (L11) |
| 05 Slide design for medical presentations | K1 (L12) |
| 06 Presenting data and uncertainty | K2, K6 (L16, L22) |
| 07 Medical English pronunciation | K3 (L05) |
| 08 Presenting in English when it is not your first language | K3 |
| 09 Grand rounds versus a conference talk | K5 |
| 10 Presenting a poster in three minutes | K1 (L18) |
| 11 A pre-talk routine for nerves | K7 |
| 12 Slowing down and using pauses | K3 (L07) |
| 13 Hybrid and online presentations | K1 (L28) |
| 14 When slides or the microphone fail | K1 (L28) |

**Effect:** the split proposed under B-3 (a) gave conference presenting and Q&A to the Academy. That contradicts guides already approved for Doctor Speaker Lab. The recommendation missed them.

**Options for the Owner:**
1. **Doctor Speaker Lab keeps individual search content; the Academy becomes the institutional brand later.** Until 36/36 the Academy does only the technical patch, true facts and entity basics. Its content calendar is replaced by institutional topics after B-6.
2. **Split by topic within the same audience.** Doctor Speaker Lab keeps its 14 topics. The Academy writes only on topics not covered there: body language, speaker identity, turning an abstract into a spoken script, media interviews and podcasts, leadership communication and deliberate rehearsal.
3. **One brand (B-3 b)** or **pause one product (B-3 c).**

**Until the Owner decides:**
- `CONTENT_CALENDAR_12_MONTHS.csv` and the cluster plan in `LANDING_PAGE_ARCHITECTURE.md` are **on hold**;
- the technical patch and the true-facts work (G-01) are not affected.
