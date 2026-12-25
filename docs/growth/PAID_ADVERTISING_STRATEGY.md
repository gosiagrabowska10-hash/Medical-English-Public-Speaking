# Paid advertising strategy

**Status:** plan only, for Owner review, 25 December 2026, prepared by Claude (AI). **No ad account, campaign, budget or spend exists or is approved.** Nothing here may start without the gates in section 1 and a separate Owner approval of a capped budget.

---

## 1. Gates before any spend

All must be true:

1. **Sales open:** 36 of 36 items approved (OD-W1-02) and an approved price [R].
2. **True landing pages:** G-01 done; claims scan clean.
3. **Measurement:** consent-gated conversion tracking tested (G-07, B-4).
4. **Waitlist and e-mail:** working, with consent records (G-06, B-5).
5. **Policy check:** every planned ad and landing page checked against `AD_POLICY_COMPLIANCE_REGISTER.md` within the previous 30 days.
6. **Budget:** a written monthly cap and a stop rule approved by the Owner.

Before these gates: **no paid activity.** Organic work (guides, LinkedIn posts, partnerships) carries the load.

---

## 2. Channel order

| Order | Channel | Why | Status of rules |
|---|---|---|---|
| 1 | **Google Search** (text ads on specific queries) | Catches people already looking for help with a talk | Google Ads rules read directly [O]; see register |
| 2 | **LinkedIn** (job title, function, seniority) | Reaches doctors and researchers by professional role | Search summaries only [W]; read before use |
| 3 | Meta (Facebook, Instagram) | Cheaper reach; weaker professional targeting | Not checked [A] |
| — | ChatGPT ads | Education is listed among rollout categories [O]; availability by country unclear | **Treat as not available** until an account review confirms eligibility |
| — | Microsoft Advertising | Same queries as Google on Bing | Not checked; consider after Google |

---

## 3. Google Search: first test design

**Campaign themes** (from `KEYWORD_RESEARCH.csv`; no volumes measured):

| Ad group | Example keywords (phrase match) | Landing page |
|---|---|---|
| Presence | "body language when presenting", "how to project your voice when presenting" | Pillar A1 |
| Media | "media training for doctors", "media interview tips for doctors" | Pillar A4 (once its lessons are approved) |
| From paper to talk | "turn an abstract into a presentation" | Pillar A3 (once its lessons are approved) |
| Course intent | "presentation skills course for doctors", "public speaking course for doctors" | Programme page |

**Topics left to Doctor Speaker Lab (B-3):** conference talk structure, Q&A, slides, posters, nerves, pauses and pronunciation. The Academy does not bid on these themes. Both brands' course-intent ads may still meet; review together before any campaign.

**Negative keywords (starting list):** free, jobs, salary, OET, IELTS, PLAB, USMLE, "medical English test", "medical English exam", translation, interpreter, nursing exam, patient, symptoms, treatment.

**Why negatives:** they filter exam and clinical-English searches (wrong intent) and keep the ads away from health queries.

**Location and language:** decided from Search Console and waitlist country data; not chosen in advance.

---

## 4. LinkedIn: first test design

- **Audience:** job titles and functions for physicians, researchers and residents; seniority bands; countries from data.
- **Never:** health or medical-condition targeting; uploaded lists without a lawful basis (adviser).
- **Formats:** single-image ad with a practical resource (checklist) leading to the waitlist; or a sponsored guide.
- **Before launch:** read LinkedIn's current advertising policies directly (they are only search summaries in this plan [W]), including any certification required for education ads.

---

## 5. Budget and stop rules

No numbers are set here, because price, margin and conversion rates are unknown.

Once the price is approved, the Owner sets:
- **monthly cap** (the most the Owner accepts losing in a test);
- **test length** (for example 4 weeks);
- **target cost per confirmed sign-up** and, after sales open, **cost per enrolment**. Rule of thumb: the cost per enrolment must stay well below the margin per enrolment [Rec].

**Stop rules [Rec]:**
- any policy disapproval → pause that ad, fix, re-check;
- spend reaches half the cap with zero confirmed sign-ups → pause and review;
- a landing-page fact turns out wrong → pause everything pointing to it.

---

## 6. Creative rules

- Plain, specific benefit: "Prepare your 10-minute research talk in English."
- No superlatives, rankings, accreditation, CME/CPD or outcome promises.
- No invented testimonials, numbers or deadlines.
- No health conditions, symptoms or treatments in text or images.
- The certificate is described only as a Certificate of Completion issued by the Academy.
- Images: no real patients; no people presented as staff unless they are.

---

## 7. Reporting

Weekly during a test, in the KPI dashboard (`GROWTH_KPI_DASHBOARD_SPEC.md`):
- spend against cap;
- clicks, landing-page views, confirmed sign-ups, cost per confirmed sign-up;
- after sales open: enrolments, cost per enrolment, refunds;
- policy status per ad.

End-of-test note: what was learned, what changes, whether to continue (Owner decision).
