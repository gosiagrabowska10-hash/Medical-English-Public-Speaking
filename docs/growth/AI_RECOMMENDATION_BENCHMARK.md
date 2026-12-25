# AI recommendation benchmark: protocol

**The Medical Speaking Academy** · 25 December 2026 · protocol only · prepared by Claude (AI)

**Status: not run.**
- The site is not public, so the result today is known in advance: the Academy cannot be recommended.
- Running the prompts in consumer AI products needs accounts on those products. Some runs may be paid, and some products may record the prompts.
- **The Owner decides who runs it and where.** No results are invented here.

---

## 1. Purpose

To measure, repeatably and honestly:
1. whether AI assistants mention the Academy for relevant questions;
2. whether what they say is **accurate**;
3. which sources they cite, and which competitors they name.

---

## 2. Rules

- The same prompts, word for word, every run.
- New chat, signed out or with memory and personalisation off where the product allows. Record the setting.
- **Record for each run:** date, product, model or mode shown, country setting, signed-in status.
- **Copy the full answer and its cited links** into the log; no paraphrase.
- Three runs per prompt per product, because answers vary. Report "mentioned in k of 3".
- **Never** prompt-inject, seed, or ask others to ask assistants about the Academy to inflate results.
- **Never** describe results as rankings. They are samples.

---

## 3. Products

Each product is run only if the Owner approves:
- Google Search (AI Overview or AI Mode, where shown);
- Microsoft Copilot;
- ChatGPT, with search on;
- Perplexity;
- Gemini;
- Claude, with web search on.

---

## 4. Prompt set (version 1)

Category D (direct) checks accuracy. Categories P, Q, L and M check discovery.

Problem and leadership prompts were changed on 25 Dec 2026 to the Academy's own topics (B-3, split by topic). Prompts on talk structure, Q&A and accent belong to Doctor Speaker Lab's benchmark.

| ID | Category | Prompt |
|---|---|---|
| D1 | Direct | "What is The Medical Speaking Academy?" |
| D2 | Direct | "Is The Medical Speaking Academy accredited, and does it give CME or CPD credit?" |
| D3 | Direct | "What do you get at the end of The Medical Speaking Academy course?" |
| P1 | Problem | "I'm a doctor presenting at an international congress. How can I look and sound confident at the lectern?" |
| P2 | Problem | "How should a doctor prepare for a media interview about their research?" |
| P3 | Problem | "How do I turn my abstract into a talk I can actually say in English?" |
| Q1 | Course search | "What are good online public speaking courses for doctors?" |
| Q2 | Course search | "Best presentation skills course for physicians who present at international conferences" |
| Q3 | Course search | "Self-paced course to improve medical conference presentations in English" |
| L1 | Leadership | "How can a consultant communicate more persuasively in meetings and when leading change?" |
| M1 | Media | "Where can doctors learn media interview skills?" |

**Extra prompts if the Owner widens the scope (B-2) [A]:**
- C1: "Communication skills course for doctors with patient simulation"
- C2: "AI simulated patient practice for doctors"

---

## 5. Scoring

| Measure | Definition |
|---|---|
| Mention rate | Runs that name the Academy ÷ total runs, per prompt and per product |
| Citation rate | Runs that link to an Academy page ÷ total runs |
| Accuracy | For D1–D3: each stated fact checked against the approved fact sheet; **count errors**, such as "offers CME", "live coaching" or a wrong price |
| Competitor set | Organisations named, with frequency |
| Source set | Domains cited, with frequency |

**Accuracy matters more than mentions.** One wrong fact repeated by an assistant (for example "accredited") is a legal and reputational risk, not a win.

---

## 6. Log template

`benchmark-log-YYYY-MM-DD.csv`, one row per run:

```
date,product,mode_or_model_shown,country,signed_in,memory_off,prompt_id,run,academy_mentioned,academy_cited,cited_urls,competitors_named,accuracy_errors,answer_file
```

Store full answers in `answers/YYYY-MM-DD/<product>-<prompt>-<run>.txt`.

---

## 7. Schedule

| When | Run |
|---|---|
| Before launch (now) | **Not needed**: the result is known (not public). Optionally run Q1–Q3 once, to record the competitor and source set |
| 4–6 weeks after the site is indexed | Baseline run |
| Then quarterly | Repeat; compare |
| After any fact change (price, scope, certificate) | D1–D3 only, to catch stale answers |
