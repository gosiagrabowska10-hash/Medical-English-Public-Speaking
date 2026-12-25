# Landing page architecture

**Status:** draft for Owner review, 25 December 2026, prepared by Claude (AI). Based on Owner decisions B-1 (a), B-2 (a), B-3 (a) and B-6 (b) of 25 December 2026. **Section 2 was rebuilt for the topic split** of 25 December 2026 (`DECISIONS_LOG.md`). **Proposal only: no page has been created or changed.**

---

## 1. Public site map (proposed)

| Page | URL | Purpose | Index | Change from today |
|---|---|---|---|---|
| Home | `/` | Position, proof, path to waitlist | Yes | Rewrite facts (G-01) |
| Programme | `/curriculum` | What is in the 30 lessons and 6 workshops | Yes | Remove instructor, live and AI elements |
| Method | `/methodology` | How the programme works (self-paced, criteria, practice) | Yes | Rewrite facts |
| About | `/about` | Who is behind the Academy; editorial standard link | Yes | Add verified facts only |
| Guides hub | `/guides` (new) | Entry to the content clusters | Yes | New; can replace or sit beside `/blog` |
| Cluster pillars | `/guides/<cluster>` (new) | One per cluster K1–K3, later K5–K7 | Yes | New |
| Guides | `/guides/<cluster>/<slug>` or `/blog/<slug>` | Answer-first articles | Yes | Two articles exist today [V] |
| Editorial standards | `/editorial-standards` (new) | Sources, review, corrections | Yes | New (G-09) |
| FAQ | `/faq` | Short, true answers | Yes | Answers now in HTML (patch); wording G-01 |
| Waitlist | `/waitlist` (new) | Consented sign-up | Yes | New (G-06, B-5) |
| Programme and price | `/pricing` | Price, terms and checkout **after the sales gate** | `noindex` until then | Remove price now |
| Contact | `/contact` | Enquiries; one line for institutions | Yes | Form storage (lead-gen gap) |
| Legal pages | `/privacy`, `/terms`, `/cookies`, `/accessibility` | Required information | Yes | Adviser updates |
| **Hidden until true** | `/ai-teachers`, `/speaking-studio`, `/instructors`, `/founder` | — | `noindex`, removed from navigation and sitemap | G-08 |
| **Later (B-6)** | `/institutions` | Speaker preparation for societies, universities, hospitals | Yes, when live | After 36/36 |

**Never public:** `/app/`, `/staff/`, `/preview/`, `/api/`, `/verify/` [V already disallowed].

---

## 2. Clusters and pillars

Academy topics only (B-3, split by topic). From `KEYWORD_RESEARCH.csv`; volumes are not measured.

| Cluster | Pillar page (working title) | Topics | Source lessons | Lesson approval today [R] |
|---|---|---|---|---|
| A1 Presence | Presence at the lectern | T1; P1 if approved | L09; L08 | Approved 1 Dec (re-approval after alignment) |
| A2 Speaker development | Developing as a medical speaker | T2, T6 | L03; L27 | L03 approved; L27 not |
| A3 From paper to talk | From paper to talk | T3; P2 if approved | L06; L13, L14 | L06 awaiting review; L13–L14 not |
| A4 Media and the public | Doctors in the media | T4 | L23, L24 | Not approved |
| A5 Leadership and congress roles | Leading and persuading as a clinician | T5; P3 if approved | L26; L19 | Not approved |

**Rule:** a guide may only draw on approved lessons. Clusters whose lessons are not approved wait.

**Not built by the Academy:** the topics of the 14 Doctor Speaker Lab guides (conference talk structure, Q&A, slides, posters, nerves, pauses, pronunciation, grand rounds, online talks). Course intent (K4) is served by the home and programme pages. Clinical communication (K9) is out of scope (B-2 a).

---

## 3. Guide template (answer-first)

1. **Title** with the question or task in the reader's words.
2. **Answer box:** 40–60 words that answer the question directly.
3. **Steps or framework** with headings that match follow-up questions.
4. **Example** (fictional or anonymised; marked as such).
5. **Common mistakes.**
6. **References** that resolve, with access dates.
7. **Author and review line** (once G-09 exists) and "last updated" date.
8. **One call to action:** the related checklist and waitlist.
9. **Internal links:** pillar, two related guides, the programme page.

Structured data: `Article` with `datePublished`, `dateModified`, `author`, `image` (the patch adds the last three fields' support) and `BreadcrumbList`.

---

## 4. Conversion components

| Component | Where | Fields or content |
|---|---|---|
| Waitlist form | Waitlist page, end of guides, home | E-mail; country; role (list); next talk date (optional); separate, unticked marketing consent; link to the privacy notice |
| Checklist offer | Guides in K1–K3 | Downloadable checklist from approved lessons, delivered after double opt-in |
| Institution line | Contact page | "Institutions: please contact us." No offer details until B-6 |

Field reasoning and consent design: `LEAD_GENERATION_STRATEGY.md`.

---

## 5. Advertising landing pages (after the sales gate)

- One page per campaign theme, matching the ad's words (for example, a 10-minute research talk).
- Same facts as the programme page; no extra claims.
- `noindex` if the page duplicates indexed content.
- No health conditions, no outcome promises, no countdown pressure that is not real.
- Policy check before launch: `AD_POLICY_COMPLIANCE_REGISTER.md`.

---

## 6. Technical rules

- Canonical URL on every page (already in `pageMetadata`) [V].
- Sharing image on every indexable page (technical patch) [V in the scratch build].
- Titles under about 60 characters, descriptions 120–160 characters [Rec].
- Sitemap lists only indexable pages; `lastmod` only from real dates.
- New pages pass the existing accessibility check (axe) before release.
