# Growth KPI dashboard specification

**Status:** specification for Owner review, 25 December 2026, prepared by Claude (AI). **No targets are set.** Targets are set only after 4 weeks of real data from a live site.

---

## 1. Main measure by stage

| Stage | Main measure | Why |
|---|---|---|
| Before sales (R2–R4) | **Confirmed waitlist sign-ups from target segments** (I-1 to I-3) | Shows that the right people want the programme |
| After sales open (R5) | **Enrolments** and **revenue** | The business result |

---

## 2. KPI definitions

| ID | KPI | Definition | Source | Frequency | Target |
|---|---|---|---|---|---|
| K-01 | Indexable pages indexed | Pages in the sitemap reported as indexed | Search Console, Bing | Weekly | 100% of sitemap pages |
| K-02 | Search impressions | Impressions for non-brand queries | Search Console | Weekly | Set after baseline |
| K-03 | Search clicks | Clicks for non-brand queries | Search Console | Weekly | Set after baseline |
| K-04 | AI feature visibility | Impressions and clicks in the Generative AI report [O] | Search Console | Monthly | Set after baseline |
| K-05 | AI benchmark score | Mean score across the fixed prompt set | `AI_RECOMMENDATION_BENCHMARK.md` | Quarterly | Set after first run |
| K-06 | Guide engagement | Share of guide visits reaching 75% | Analytics | Monthly | Set after baseline |
| K-07 | Sign-up rate | `waitlist_submit` ÷ visits to pages with a form | Analytics | Weekly | Set after baseline |
| K-08 | Confirmation rate | `waitlist_confirm` ÷ `waitlist_submit` | E-mail platform | Weekly | Set after baseline |
| K-09 | **Confirmed sign-ups, target segments** | Confirmed contacts with role in I-1 to I-3 | Waitlist | Weekly | Set after baseline |
| K-10 | Unsubscribe rate | Unsubscribes ÷ e-mails delivered | E-mail platform | Per send | Watch for rises |
| K-11 | Partnership conversations | Societies or universities in active discussion | Owner log | Monthly | Owner sets |
| K-12 | Enrolments (after R5) | Completed purchases | Checkout | Weekly | Set after launch |
| K-13 | Cost per enrolment (paid tests) | Spend ÷ enrolments from paid | Ad platforms + checkout | Weekly during tests | Below margin per enrolment |
| K-14 | Refund rate (after R5) | Refunds ÷ enrolments | Checkout | Monthly | Watch |
| K-15 | Facts accuracy | Claims scan findings on rendered pages | Claims scan | Each release | Zero |

---

## 3. Layout

One page, read from top to bottom.

1. **Headline row (stat tiles):** K-09 this week and last 4 weeks; K-07; K-08; after R5, K-12.
2. **Visibility:** K-02 and K-03 as weekly lines (one chart each, same time axis); K-01 as a single number.
3. **AI visibility:** K-04 monthly bars; K-05 quarterly table by prompt group.
4. **Content:** table of guides with visits, 75% reads and sign-ups; sortable.
5. **Sources:** sign-ups by channel (section 5 of `ANALYTICS_AND_ATTRIBUTION.md`) as horizontal bars.
6. **Audience:** sign-ups by role and by country (tables, top 10 countries).
7. **Paid (only during tests):** spend against cap, cost per confirmed sign-up, policy status.
8. **Health checks:** K-10, K-15, last tag check date.

**Rules:** one measure per chart; no dual axes; a table view for every chart; labels in text colours; no targets drawn until they exist.

---

## 4. Data sources and refresh

| Source | Method | Refresh |
|---|---|---|
| Search Console, Bing | Export or API | Weekly |
| Analytics tool | Export or API | Weekly |
| E-mail platform | Export | Weekly |
| Waitlist | Database query (role, country, source; no names or e-mails) | Weekly |
| Ad platforms | Export | Weekly during tests |
| Benchmark | CSV log | Quarterly |

The simplest start is a spreadsheet updated weekly; a live dashboard only when the volume justifies it [Rec].

---

## 5. Review rhythm

- **Weekly (15 minutes):** headline row, anything unusual, actions.
- **Monthly:** content table, sources, audience; choose next month's content.
- **Quarterly:** benchmark, attribution review, targets (from the second quarter of data).
