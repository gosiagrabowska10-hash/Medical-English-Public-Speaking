# Lead scoring model

**Status:** proposal for Owner review, 25 December 2026, prepared by Claude (AI). **Profiling questions need adviser review (PC-06) before use.**

**Purpose:** with a small list, decide which content and help each contact receives first. The score never decides price, access or any other outcome with legal or similar effect. Contacts can ask what is recorded about them.

The point values below are **starting design choices**, not measured facts. They are reviewed once real data exists (section 5).

---

## 1. Inputs

Only data the contact gave us or actions on our own site and e-mails, with consent where needed.

| Input | Source |
|---|---|
| Role, country, next talk date | Waitlist form |
| Resource requested | Form |
| E-mail opens and clicks | E-mail platform (only if tracking is allowed for that contact; adviser) |
| Pages viewed | Analytics, only with consent where required |

**Never used:** health information, inferred age, nationality, employer from third-party data, social media scraping.

---

## 2. Fit score (who they are)

| Signal | Points |
|---|---|
| Role: researcher/PhD, resident/fellow, consultant/attending | 10 |
| Role: other medical professional | 5 |
| Role: other (not medical) | 0 |
| Next talk date given | 10 |
| Next talk within 3 months | +5 |

---

## 3. Intent score (what they do)

| Signal | Points | Expires after |
|---|---|---|
| Confirmed double opt-in | 5 | — |
| Requested a resource | 5 per resource, at most 15 | 6 months |
| Clicked a programme link in an e-mail | 5 | 3 months |
| Viewed the programme page twice in 14 days | 5 | 1 month |
| Replied to an e-mail | 10 | 3 months |

---

## 4. Bands and what they trigger

| Band | Total | Action |
|---|---|---|
| **A: preparing a talk soon** | Fit ≥ 20 and talk within 3 months | "Conference countdown" sequence; offer the most practical resource first |
| **B: engaged** | Total ≥ 25 | Standard nurture; first in line for the sales-open announcement |
| **C: interested** | Total 10–24 | Standard nurture at normal pace |
| **D: low fit** | Fit 0 | Resource only; no sales e-mails unless marketing consent is given |

When sales open, every consented contact receives the same offer and price. Bands only change the order and content of e-mails.

---

## 5. Review

- After the first 100 confirmed contacts, or 3 months, whichever is later: compare bands with replies and, later, enrolments.
- Change points only on evidence; log every change with its date.
- Remove a signal that does not predict anything.
