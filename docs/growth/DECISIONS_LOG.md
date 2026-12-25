# Owner decisions log: growth programme

Decisions are recorded with their date. The documents in this folder are still drafts; only the decisions below are approved.

## 25 December 2026: decisions B-1 to B-8

Owner decision: the recommendations in `DECYZJE_WLASCICIELA_B1-B8_pl.md` are accepted.

| ID | Decision | Meaning | Follow-up |
|---|---|---|---|
| B-1 | (a) Keep the tagline and programme name | "Your Expertise Deserves to Be Heard." and "Medical Public Speaking Professional Programme" stay | None now; the brief's tagline is not adopted |
| B-2 | (a) Public speaking only | No clinical or patient communication, no live institutional workshops, no AI simulation; keyword cluster K9 is out of scope | G-01 wording without AI, instructors or live sessions |
| B-3 | (a) Different buyers and searches for the Academy and Doctor Speaker Lab | Open issue found the same day; **resolved by topic** (below) | Academy topics T1–T6 and additions P1–P3 (approved the same day); the two existing articles replaced on the branch by T1 and T2 drafts |
| B-4 | (b) EU analytics tool without cookies at the start; GA4 only before the first paid campaign | Tool not chosen yet | Shortlist with current prices; adviser on consent (PC-02) |
| B-5 | (b) Marketing e-mail platform, data stored in the EU | Platform not chosen yet | Shortlist; adviser (PC-03, PC-04) |
| B-6 | (b) Institutional offer later (after 36/36 and a data processing agreement template) | Until then one line on the contact page | Part of G-01 wording |
| B-7 | A: open crawler policy | Search and training crawlers allowed; private areas stay disallowed; Search generative AI control stays on "Include" | The current `robots.ts` (with the technical patch) already implements this; no further change |
| B-8 | (b) Branch with the technical patch and the `docs/growth/` folder | Branch `growth/technical-fixes`; no merge to `main` without a separate decision | G-01 and G-08 in the repository need a separate approval (B-8 c) |

## Issue found: B-3 and the Doctor Speaker Lab guides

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

**Resolved later the same day:** option 2 (see below).

## 25 December 2026 (later): B-3 resolved by topic

Owner decision: **option 2, split by topic.** Doctor Speaker Lab keeps the 14 topics of its approved guides. The Academy writes only on topics those guides do not cover.

### Academy topics (decided)

| ID | Topic | Source lessons | Lesson approval today [R] | Check against the Doctor Speaker Lab guides (25 Dec 2026) |
|---|---|---|---|---|
| T1 | Body language and presence | L09 | Approved 1 Dec (re-approval after alignment) | No guide on it; "posture" appears once in guide 11. L09 also has a section on online presence: guide 13 covers online and hybrid sessions, so the Academy guide keeps to the room |
| T2 | Speaker identity | L03 | Approved 1 Dec (re-approval after alignment) | No guide on it |
| T3 | Turning an abstract into a spoken script | L06 | Awaiting review | No guide on it; guide 04 mentions abstracts once |
| T4 | Media interviews and podcasts | L23, L24 | Not approved | No guide on it |
| T5 | Leadership communication and persuasion | L26 | Not approved | No guide on it |
| T6 | Deliberate rehearsal | L27 | Not approved | No guide on it, but every guide has a short rehearsal step: the Academy's guide must go deeper (a practice method), not repeat those steps |

### Additions (Owner decision, 25 December 2026: approved)

Checked the same way: no Doctor Speaker Lab guide is about these topics.

Approving a topic does not approve lesson content. A guide on P2 or P3 still waits until its lessons (L13, L14, L19) are approved; each guide still needs Owner approval.

| ID | Topic | Source lessons | Lesson approval today [R] | Note |
|---|---|---|---|---|
| P1 | Voice projection and vocal variety | L08 | Approved 1 Dec (re-approval after alignment) | Guide 11 has a short warm-up step; projection and vocal variety are not covered |
| P2 | Storytelling and ethical case narratives | L13, L14 | Not approved | Some guides mention "the story" of the data; none teaches storytelling or case narratives |
| P3 | Chairing a session and networking at congresses | L19 | Not approved | Guides mention the session chair only when answering questions |

Not proposed: teaching and interactive lecturing (L25). Guide 09 already covers adapting a talk for grand rounds and teaching sessions.

### Remaining overlaps (need Owner decision)

1. **The Academy's two existing articles** overlap Doctor Speaker Lab guides:
   - "How to present research at an international medical conference" overlaps guide 02;
   - "Intelligibility, not accent" overlaps guide 08.

   Neither site is live, so nothing competes yet. **Owner decision, 25 December 2026:** replace the two articles with the first Academy guides (T1, T2), on branch `growth/technical-fixes`.

   **Done on the branch (25 Dec 2026):**
   - `src/content/articles.ts`: the two articles replaced by "Body Language at the Lectern" (T1, from L09) and "Your Speaker Identity in Three Words" (T2, from L03). Research statements and sources are taken from those lessons' own reference lists; the examples are labelled as illustrative. The online-presence part of L09 and the hedging part of L03 are left out (Doctor Speaker Lab guides 13 and 06).
   - The planned-topics list on the journal page now shows Academy topics only, and its lead says "Topics planned by the Academy editorial team" (it said the articles were being written).
   - The journal page description no longer names conference presentations or English communication.
   - **Status:** draft text. It needs Owner approval before any merge into `main`. The publication date (25 Dec 2026) must be set to the real date at publication.
2. **Course-intent searches** (for example "public speaking course for doctors") will be contested by both brands' programme pages. This cannot be avoided while both sell a course. Each programme page should lead with its own angle: Doctor Speaker Lab with pronunciation and everyday practice, the Academy with presence, media and leadership.

### Effect on the documents

The following are rebuilt for the topic split:
- `CONTENT_CALENDAR_12_MONTHS.csv`;
- `KEYWORD_RESEARCH.csv`: Academy clusters A1–A5; former clusters marked as Doctor Speaker Lab topics;
- the clusters in `LANDING_PAGE_ARCHITECTURE.md`;
- the lead magnets in `LEAD_GENERATION_STRATEGY.md`;
- `EMAIL_NURTURE_SEQUENCES.md`;
- the benchmark prompts;
- the advertising themes.

After the approval of P1–P3, the conditions "only if approved" were removed from these documents.

## Found on 25 December 2026 (not fixed)

- **Unknown journal addresses answer 200:** `/blog/<any unknown slug>` returns status 200 with a "not found" page marked `noindex`, instead of 404. Other unknown addresses (for example `/does-not-exist`) return 404. Existing behaviour, not caused by the article change. Likely cause: the page is streamed (Cache Components with Partial Prefetching), so the status is sent before `notFound()` runs. `noindex` keeps such pages out of search results; a real 404 is still better. Needs a separate technical decision.
- **Article call to action:** under each article the site shows "Practise these skills with structure and feedback." Whether "feedback" fits the self-service course without AI at launch belongs to the G-01 wording review.
