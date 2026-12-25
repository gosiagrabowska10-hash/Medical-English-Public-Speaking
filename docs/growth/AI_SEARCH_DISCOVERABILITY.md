# AI search and AI assistant discoverability

**The Medical Speaking Academy** · 25 December 2026 · baseline and plan · prepared by Claude (AI)

**Labels** (as in `00_BASELINE_AUDIT.md`):
- **[V]** verified in this audit;
- **[R]** recorded by the Owner;
- **[O]** read directly on the official page on 25 Dec 2026 (Google Search Central and Search Console Help pages; Google Ads policy pages; OpenAI ad policies and crawler IP lists);
- **[W]** from web search summaries; **the page itself was not opened** (Bing pages, OpenAI crawler documentation, LinkedIn policies);
- **[A]** assumption;
- **[Rec]** recommendation.

**Guarantees:** no tactic here guarantees a mention, a citation or a ranking in any AI system. Bing says this plainly: GEO "does not guarantee grounding or citations" [W].

---

## 1. How AI systems find and describe a course

AI answers about "the best course for X" come from two sources:

1. **Live retrieval (grounding).** The assistant searches an index and cites pages:
   - Google AI Overviews and AI Mode use Google's index;
   - Copilot uses Bing's;
   - ChatGPT search uses OpenAI's own crawler and partners;
   - Perplexity uses its own.

   **This needs a public, crawlable, indexed page that answers the question.** For Google this is stated directly [O]: AI features use "retrieval-augmented generation" from the Search index, together with "query fan-out" (related searches the model runs itself).
2. **Model knowledge.** Training data, gathered months before. A new academy is absent from it. Training crawlers can be allowed or refused separately from search crawlers. [W]

**Consequence for the Academy [A]:**
- In the first 6–12 months, visibility can only come from **live retrieval**.
- That means the same foundations as classic SEO: indexing, clear facts, answerable pages, and corroboration on other sites.

---

## 2. Current status

| Check | Result | Label |
|---|---|---|
| Public, indexed pages | None (no domain) | [V] |
| Name collision | Exact phrase "Medical Speaking Academy": no organisation found on 25 Dec 2026; similar academy names exist | [W] |
| Facts an assistant would learn from the current pages | Superseded claims: live group coaching, human assessor, Competent, online verification, studio, AI teachers, PLN 1,490 (see SEO-01) | [V] · [R] |
| Organisation entity data | Name, URL, slogan, description only | [V] |
| Answerable pages | FAQ (answers not in HTML), 2 articles without references | [V] |
| robots.txt | `User-Agent: *` allows everything, AI crawlers included; no separate policy | [V] |
| AI benchmark | Not run: no public site; see `AI_RECOMMENDATION_BENCHMARK.md` | [V] |

---

## 3. Crawler policy (Owner decision B-7)

What the platforms say ([O] where read directly, otherwise [W]):

| Crawler | Used for | Control |
|---|---|---|
| Googlebot [O] | Search, including AI Overviews and AI Mode | Normal robots rules; snippet controls (`nosnippet`, `data-nosnippet`, `max-snippet`); `noindex` |
| **Search generative AI control** [O] (Search Console setting, not a crawler) | Whether the site is used for grounding or shown, links included, in AI Overviews, AI Mode and Discover AI features | Search Console settings (all sites since 31 Aug 2026). Google: a site "must be included" to be eligible; **"Include" is the default**. It does not affect training or ranking elsewhere in Search |
| Google-Extended [O] | AI model training (including the models behind Search AI features) and grounding in other Google AI products, such as the Gemini app; **not** a ranking signal, no effect on inclusion in Search | robots.txt token only; no separate user agent |
| `__usage_ai-training` [O] | Shared training-preference signal | Google plans support in early 2027 |
| Bingbot | Bing search and Copilot grounding | robots rules; page-level AI grounding preference (Allow, DisallowExtended, Disallow); NOCACHE and NOARCHIVE limit Copilot use |
| OAI-SearchBot | ChatGPT search results [W] | robots.txt [W]; IP list published at openai.com/searchbot.json [O] |
| GPTBot | OpenAI model training [W] | robots.txt [W]; IP list at openai.com/gptbot.json [O] |
| ChatGPT-User | Visits started by a user in ChatGPT; robots rules may not apply [W] | IP list at openai.com/chatgpt-user.json [O] |
| PerplexityBot and others | Their own search | robots.txt (check each operator's documentation) |

**Bing deadline [W]:** pages that use NOCACHE or NOARCHIVE must publish an AI grounding preference **and** record a temporary preference in Bing Webmaster Tools **before 1 March 2027**. Otherwise they default to "Allow". The Academy uses neither directive today [V], so this does not apply unless that changes.

**Options for B-7 [Rec]:**

| Option | Search crawlers (Googlebot, Bingbot, OAI-SearchBot, PerplexityBot) | Training crawlers (GPTBot, Google-Extended, CCBot and similar) | Effect |
|---|---|---|---|
| **A: open (Owner decision, 25 Dec 2026)** | Allow | Allow | Maximum chance of being known and cited |
| B: search only | Allow | Disallow | Cited in AI search; content not used for training |
| C: closed | Disallow | Disallow | Not recommended: invisible in AI search |

**Under options A and B,** also keep the site **included** in Google's Search generative AI control in Search Console [O]. Robots rules alone do not decide AI Overviews and AI Mode eligibility.

**Private areas must stay disallowed under every option:** `/app/`, `/staff/`, `/preview/`, `/api/` and `/verify/`. Lessons and dashboards must never be public or indexed (brief rule; [V] already the case).

---

## 4. What makes a page citable [A]

These are not platform guarantees; they are the common pattern in AI-cited pages:

1. **One question per page section, answered in the first two sentences**, then the detail.
2. **Plain, checkable facts:**
   - what the course is;
   - who it is for and **not** for;
   - how long it takes;
   - what you receive (a Certificate of Completion, **not** a qualification);
   - what it does **not** include (no CME/CPD, no live coaching).
3. **Visible text, not hidden in scripts.** This is why SEO-03 (FAQ answers) matters.
4. **Sources.** References to published research on presentation and communication, as the Content Standard already requires for lessons.
5. **Named, verifiable people** (authors and reviewers) once they have consented.
6. **Consistent facts everywhere.** The same name, description, duration and certificate wording on the site, LinkedIn, directories and partner pages. Inconsistency makes assistants hedge or mix entities.
7. **Freshness.** Visible "last reviewed" dates and accurate sitemap `lastmod`.

---

## 5. Entity foundation (G-05)

Google states [O] that structured data is **not required** for its AI features and that no special schema exists; `llms.txt` files are not used by Google Search. Structured data still helps rich results and gives other systems clean facts, so it is worth doing, but it is not a shortcut.

**Organization structured data** to add once the details are verified (draft, not for publication):
- `@type`: `EducationalOrganization`;
- `name`, `alternateName` (only if used consistently), `url`, `logo` (square, at least 112 × 112 px);
- `description`: the decided positioning sentence (B-1);
- `sameAs`: only profiles that exist and that the Owner controls, such as LinkedIn;
- `contactPoint`: a role mailbox, once it exists;
- `founder`: only once named and verified.

**Never add:** ratings, reviews, accreditation, awards, or member counts that do not exist.

**Off-site consistency [Rec]:**
- **First:** a LinkedIn company page.
- **Later:** professional directories and society partner pages, once real.
- **Every profile** uses the same one-sentence description and links to the same canonical URL.

---

## 6. Content that answers AI-style questions

Planned pages. All drafts need Owner approval, and content may come only from approved lessons or cited sources.

| Question people ask assistants [A] | Page type | Source in the course |
|---|---|---|
| "How do I structure a 10-minute talk at an international medical conference?" | Guide | L17–L19 (approval pending; outline only until approved) |
| "How do I answer difficult questions after my presentation, in English?" | Guide | L20–L22 (pending) |
| "Does my accent matter when I present in English?" | Guide (the existing article, expanded with references) | L04–L06 (pending) |
| "How do I calm nerves before presenting at a conference?" | Guide, with safe wording (no mental-health advice) | L01–L03 (approved) |
| "What should a presentation skills course for doctors include?" | Neutral buyer's guide; no competitor names without legal review | Course structure |
| "Is The Medical Speaking Academy accredited? Does it give CME?" | FAQ entry: clear "no", and what it does give | Recorded decisions |

---

## 7. Measurement

- **Bing Webmaster Tools, AI Performance report** [W]: grounding queries and citations for the site. Shows nothing until there is citation activity.
- **Search Console [O]:** a **Generative AI performance report** and an Insights report show how content performs in AI Overviews and AI Mode. At setup, also check the **Search generative AI control** (the site must be included).
- **Referrals:** traffic from chatgpt.com, perplexity.ai, copilot.microsoft.com and gemini.google.com in analytics, once analytics is consented and live.
- **The benchmark** (`AI_RECOMMENDATION_BENCHMARK.md`): a fixed prompt set, run before launch and then quarterly.

---

## 8. Prioritised actions

| Order | Action | Backlog ID | Needs |
|---|---|---|---|
| 1 | Correct facts in pages, FAQ and JSON-LD | G-01 | B-1, B-2; approved wording; repo permission |
| 2 | FAQ answers in HTML | G-04 | Repo permission |
| 3 | Entity data and LinkedIn page | G-05 | Verified details; the Owner creates the profiles |
| 4 | Crawler policy | G-12 | B-7 |
| 5 | Domain, Search Console, Bing Webmaster Tools, IndexNow | — | Domain and hosting decisions |
| 6 | Answer-first guides from approved lessons, with references | G-10, G-11 | Owner approval per piece |
| 7 | First benchmark run (after the site is live) | G-15 | Live site |
