# 90-day implementation roadmap (proposal)

**The Medical Speaking Academy** · 25 December 2026 · **proposal: authorises nothing** · prepared by Claude (AI)

**Basis:**
- `00_BASELINE_AUDIT.md`: backlog G-01 to G-18, decisions B-1 to B-8;
- `SEO_AUDIT.md`, `AI_SEARCH_DISCOVERABILITY.md`.

**Timing:**
- **Day 0** is the day the Owner approves this roadmap; weeks count from there.
- Dates move with Owner decisions and adviser lead times, which are outside our control.

**Who:**
- **Owner:** decisions, approvals, accounts in the Owner's name.
- **Claude:** drafting, building in a branch, checks.
- **Adviser:** legal and privacy questions.

**Not in these 90 days unless a gate opens:**
- paid advertising;
- publishing a price;
- checkout;
- institutional sales;
- AI features.

---

## Gates

| Gate | Opens when | Unlocks |
|---|---|---|
| **R0: decisions** | B-1 to B-3 recorded (B-4 to B-8 may follow) | All writing that depends on positioning |
| **R1: repository permission** | B-8 approved: work in a branch, for named items only | G-01, G-03, G-04, G-08, G-12, G-13, G-14 |
| **R2: facts correct** | Claims scan green, and the Owner has signed off the corrected pages | Any publication or indexing |
| **R3: live site** | Domain and hosting decided and set up by the Owner; R2 passed | Search Console, Bing, IndexNow, waitlist, measurement |
| **R4: consent and processors** | Adviser input on PC-02 to PC-05; privacy notice updated | Analytics and marketing tags; the email list |
| **R5: sales gate** | 36/36 academic approvals (OD-W1-02) and commerce decisions | Paid campaigns; price; checkout |

---

## Weeks 0–2: Decide (gate R0)

| Task | Who | Output | Done when |
|---|---|---|---|
| Decision pack B-1 to B-3: tagline, flagship name, scope, MSA vs Doctor Speaker Lab | Claude drafts options; Owner decides | One-page pack with consequences per option | Decisions recorded with dates |
| Decisions B-4 to B-8: measurement, email platform, institutional offer, AI crawlers, repository permission | Owner | Recorded decisions | Recorded |
| Corrected-wording proposal for G-01 (T-13 to T-26), side by side with current text | Claude | Draft in the working folder | Owner approves the wording |
| Remaining planning drafts that do not depend on positioning: analytics event plan, ad policy register, KPI specification | Claude | Drafts | Owner review |

---

## Weeks 1–4: Truth (gates R1 → R2)

Work in a branch. Nothing merged or deployed without approval.

| Task | Backlog | Output | Verification |
|---|---|---|---|
| Apply the approved wording to pages, FAQ, pricing card, metadata and Course JSON-LD; remove the price and `Offer` | G-01, G-13 | Branch | Rendered-HTML claims scan: 0 superseded phrases |
| Sharing image on all pages | G-03 | Branch | Crawl: `og:image` on every indexable page |
| FAQ answers in HTML | G-04 | Branch | Answer text present with scripts removed |
| Hide or rewrite out-of-scope pages | G-08 | Branch | Sitemap and `noindex` check |
| Hygiene: `en-GB`, sitemap `lastmod`, robots for `/login` and `/register`, titles | G-14 | Branch | Crawl comparison |
| Full repository test suite and accessibility gate | — | Test report | All pass; 0 axe violations |

---

## Weeks 3–6: Foundations (gates R3, R4)

| Task | Who | Verification |
|---|---|---|
| Domain and hosting set up (if approved) | Owner (accounts); Claude (configuration guide) | Site reachable; headers and `noindex` checks repeated live |
| Search Console and Bing Webmaster Tools; sitemaps submitted; IndexNow; Search generative AI control left on "Include" (B-7) | Owner (accounts); Claude (steps) | Coverage reports show the expected pages only; control setting checked |
| Entity foundation: Organization schema, LinkedIn page, one canonical description | Owner (profiles); Claude (texts and schema) | Validator; profile check |
| Consent-gated measurement and event plan; UTM capture | Claude, after B-4 and adviser input | Tags load only after consent; test events recorded |
| Waitlist with double opt-in and separate marketing consent; minimal qualification fields | Claude, after B-5 and adviser input | End-to-end test; consent record; deletion test |
| AI crawler policy | Claude, after B-7 | Rendered robots.txt |

---

## Weeks 5–10: Authority content

All content drafts come from approved lessons or cited sources and are published only after Owner approval.

| Task | Backlog | Output | Verification |
|---|---|---|---|
| Editorial standards page; author and reviewer model | G-09 | Draft | Owner approval; named people only with consent |
| Academy cluster A1, presence (T1, and P1 if approved): pillar plus 2–3 guides | G-10 | Drafts | Reference check; Owner approval per piece |
| Academy cluster A2, speaker development (T2): 1–2 guides; further clusters as their lessons are approved | G-11 | Drafts | As above |
| Expand the two existing articles with references and dates | G-06 (SEO) | Drafts | As above |
| First AI benchmark run, 4–6 weeks after indexing | G-15 | Dated log | Protocol followed |

**Constraint:** lessons L04–L06 and L11–L30 and workshops W1–W6 are not approved [R]. Guides that rely on them stay **outlines** until their lessons are approved. Only L01–L03 and L07–L10 are approved, and those are pending re-approval after alignment.

---

## Weeks 8–13: Learn

| Task | Output | Verification |
|---|---|---|
| Waitlist analysis: segments, countries, talk dates, institutional interest | Short report; real counts only | Numbers reproducible from the list export |
| Five to ten learner interviews (Owner-led; consent recorded) | Notes; segment validation | Owner confirms |
| Institutional page draft for N-1 and N-2 (if B-6 = now) | Draft | Owner and adviser review |
| Ad policy register and paid pilot **plan** (no spend) | `AD_POLICY_COMPLIANCE_REGISTER.md`, `PAID_ADVERTISING_STRATEGY.md` | Owner review; R5 decides timing |
| 12-month content calendar | `CONTENT_CALENDAR_12_MONTHS.csv` | Owner review |

---

## Process measures for the 90 days

These count work done, not market results. No targets are set for traffic, rankings or sign-ups: there is no baseline to set them from.

| Measure | Target |
|---|---|
| Owner decisions B-1 to B-8 recorded | 8 of 8 |
| Superseded claims in rendered pages | 0 |
| Indexable pages with `og:image` | 100% |
| Pages indexed (Search Console) versus pages intended | Report the numbers; investigate any gap |
| Guides approved and published | Report the number |
| Waitlist sign-ups with valid consent records | Report the number; 100% with a consent record |
| AI benchmark | 1 baseline run logged |

**First market baselines** (impressions, clicks, AI citations, sign-up rate) are set **at day 90** from real data.
