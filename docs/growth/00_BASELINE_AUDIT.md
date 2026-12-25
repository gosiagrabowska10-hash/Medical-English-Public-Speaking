# Baseline audit: search, AI discoverability, brand authority, lead generation and advertising

**The Medical Speaking Academy** · 25 December 2026 · prepared by Claude (AI) for the Academy Owner

**Status:**
- This is a read-only baseline. It **approves nothing and changes nothing**.
- The repository was not modified. Nothing was published, deployed, purchased or sent.
- Every recommendation needs the Owner's approval before work starts.

**Scope:**
- the repository `gosiagrabowska10-hash/medical-english-public-speaking` at commit `8817f5d` (28 Nov 2026), confirmed identical to GitHub on 25 Dec 2026;
- a local production build of a copy of it;
- the Owner's planning records for the Academy, dated 25 Nov to 16 Dec 2026;
- public web search on 23–25 Dec 2026, using generic keywords and the brand name only.

**Companion files in this folder:**

| File | What it covers |
|---|---|
| `SEO_AUDIT.md` | technical and on-page detail |
| `AI_SEARCH_DISCOVERABILITY.md` | AI search and AI assistants |
| `AI_RECOMMENDATION_BENCHMARK.md` | the test protocol for AI answers |
| `COMPETITOR_ANALYSIS.md` | competitors |
| `KEYWORD_RESEARCH.csv` | search-intent map |
| `90_DAY_IMPLEMENTATION_ROADMAP.md` | the 90-day plan |
| `README.md` | status of all 18 requested deliverables |

---

## How to read this report

Every statement carries one label:

| Label | Meaning |
|---|---|
| **[V]** | **Verified** in this audit from the repository or the local build. The evidence is named. |
| **[R]** | **Recorded** in the Owner's planning records, with its date. Not re-verified. **Must be reconfirmed** before anything is changed. |
| **[O]** | Read directly on the **official page** on 25 Dec 2026 (date of the page given where shown). Platforms change these pages often: recheck before acting. |
| **[W]** | From **web search summaries** of a public page; the page itself was not opened. Check again before relying on it. |
| **[A]** | **Assumption** or professional judgement. Not verified. |
| **[Rec]** | **Recommendation.** Needs Owner approval. |

**Severity:**
- **Critical:** blocks launch, or creates legal or reputational risk.
- **High:** large effect on growth.
- **Medium:** clear benefit; can wait for the right stage.
- **Low:** polish.

**Not in this report:**
- no search volumes, rankings, traffic, conversion rates, click costs or competitor revenue (none were measured);
- no legal conclusions. Points marked "adviser" are questions for qualified advisers.

---

## Executive summary

1. **[V] The site is not live.** There is no production domain, no hosting, no analytics and no Search Console, so **there is no search or AI visibility to measure yet**. The baseline is zero by construction.
2. **[V] The technical base is good:**
   - static pages, unique titles and descriptions, canonicals;
   - private areas kept out of indexes;
   - structured data, strong security headers;
   - 0 automated accessibility violations on 7 key pages.

   One clear defect: **no social-sharing image on any content page** (SEO-02).
3. **[V] + [R] The biggest problem is truth, not SEO.** Public pages, the FAQ and the Course structured data describe a product the Owner has since changed:
   - live group coaching, human assessors, "Competent" status, online certificate verification;
   - a recording studio, AI teachers;
   - a published price.

   Search engines and AI assistants would repeat these. Under consumer law they risk being treated as misleading.
4. **[R] The product cannot be sold yet.** Sales open only after all 36 lessons and workshops are academically approved (OD-W1-02, 30 Nov). On 1 Dec, 7 of 36 were approved. Paid advertising before that point would buy attention for something nobody can purchase.
5. **[V] + [R] The growth brief conflicts with recorded decisions.**
   - **Tagline:** the brief's tagline differs from the site's.
   - **Scope:** the brief adds clinical and patient communication, workshops, institutional programmes and an "AI Simulation Lab". The recorded model is a **self-service public-speaking course, with no instructors or live sessions and preferably no AI at launch**.
   - **These are Owner decisions.** This audit does not adopt either side.
6. **[R] The Owner runs a second, independent product for the same audience** (Doctor Speaker Lab, separate since 16 Dec 2026). Both would compete for the same search phrases and the same buyers. The Owner needs to decide how the two are positioned.
7. **[V] There is no lead capture beyond a contact form.** No waitlist, newsletter, lead magnet, CRM, qualification or campaign tracking. The consent banner is ready for analytics and marketing categories, but nothing is connected.
8. **[V] Authority signals are thin, and the site is honest about it.** It has no named founder, faculty or authors, no references in its two articles, no organisation logo or profiles in structured data, and no contact email. Competitors often offer CME/CPD credit; the Academy has none and must not imply it.
9. **[W] The competitive white space is real but narrow.** We found **no** offer that combines conference-level speaking for doctors with presenting and answering questions in English as a second language, self-paced. Specialist presentation courses exist; most carry CME/CPD credit and named faculty.
10. **[Rec] Strategy in one line: truth first, then visibility, then paid reach.**
    - correct the facts and the entity;
    - capture interest honestly (a waitlist);
    - measure with consent;
    - publish evidence-based content;
    - advertise only once sales are open.

**Since the baseline (same day):** all 18 deliverables are drafted, the Owner decision pack is ready, and a technical patch is tested but not applied. See §14.

---

## 1. Current technical and SEO status

Full detail, with the rendered page inventory, is in `SEO_AUDIT.md`.

| ID | Finding | Severity | Label |
|---|---|---|---|
| SEO-01 | Public pages, FAQ and Course JSON-LD state superseded features and the unapproved price PLN 1,490 | **Critical** | [V] text · [R] decisions |
| SEO-02 | No `og:image` on any of the 23 content pages, because the page-level `openGraph` object overrides the inherited one. The 404 page has it | **High** | [V] |
| SEO-03 | FAQ answers are not in the page HTML. They exist only in JSON-LD and the client payload, so non-JavaScript crawlers see questions without answers | **High** | [V] |
| SEO-04 | No domain, hosting, Search Console, Bing Webmaster Tools or IndexNow | **High** | [V] |
| SEO-05 | Course JSON-LD: `courseWorkload: "P10W"` (should be study effort), a superseded description and an unapproved `Offer` | Medium | [V] |
| SEO-06 | 2 articles; no named author, references, `dateModified` or image; titles of 98 and 106 characters | Medium | [V] |
| SEO-07 | Placeholder or out-of-scope pages are indexable: `/founder`, `/instructors`, `/speaking-studio`, `/ai-teachers` | Medium | [V] · [R] |
| SEO-08 | robots.txt blocks `/login` and `/register`, which also carry `noindex` (crawlers cannot see it). It has a non-standard `Host` line and no AI-crawler policy | Low | [V] |
| SEO-09 | `lang="en"` while the content and `og:locale` are British English | Low | [V] |
| SEO-10 | No `lastmod` for static pages in the sitemap | Low | [V] |
| SEO-11 | About 1.05–1.34 MB and 23–42 requests per page (local). LCP 96–348 ms locally; CLS 0 | Low | [V] (local, not field data) |
| SEO-12 | Titles and keywords follow the current positioning; they must follow whatever positioning the Owner decides | Medium | [V] · [A] |

**Strengths [V]:**
- all marketing pages are prerendered HTML;
- one H1 per page; canonical on every page;
- `noindex` on `/app`, `/preview`, the auth pages, `/design-system` and 404;
- XML sitemap; valid JSON-LD for Organization, Course, FAQPage and Article;
- strong security headers; no horizontal overflow on mobile;
- 0 axe violations (WCAG 2.x A/AA rule set, 7 pages).

---

## 2. AI discoverability status

Detail is in `AI_SEARCH_DISCOVERABILITY.md`; the test protocol is in `AI_RECOMMENDATION_BENCHMARK.md`.

**Status [V]: invisible by construction.** AI search features (Google AI Overviews and AI Mode, Bing/Copilot, ChatGPT search, Perplexity) draw on public, crawlable, indexed pages. The Academy has none yet.

**One new setup step [O]:** at Search Console setup, check that the site is **included** in the "Search generative AI" control. Google states this is a condition for appearing in AI Overviews and AI Mode.

- **Name collision [W]:** an exact-phrase search for "Medical Speaking Academy" found **no organisation of that name** on 25 Dec 2026. Similar names exist, such as "Clinical Confidence Academy", "Bedside Lingo Academy" and "Mayo Clinic Academy Speakers Bureau". That is an opportunity to own the name, but the name is generic. Assistants may blend it with similar entities unless the entity data is consistent.
- **What AI systems would learn today [V]:** the facts in SEO-01. **This is the main AI risk:** an assistant repeating "live coaching", "human-assessed", "online verification" or "PLN 1,490" after the Owner has changed them.
- **Crawler policy [V]:** `User-Agent: *` allows every crawler, including AI training crawlers. Nothing is tuned for AI search crawlers versus training crawlers. That is a business decision (B-7).
- **Entity signals [V]:**
  - the Organization schema has only a name, URL, slogan and description;
  - no logo, `sameAs` profiles, contact point, founder or founding date;
  - no consistent profiles elsewhere: no LinkedIn page, no directories.
- **Answerable content [V]:**
  - one FAQ, whose answers are not in the HTML;
  - two articles without references;
  - no glossary, no comparison or "how to choose" pages, no stated methodology sources.

**What the platforms say:**
- **Google [O]** (pages updated 24 Nov and 2 Dec 2026):
  - To appear in AI Overviews and AI Mode, a page must be indexed and eligible for a snippet.
  - **New:** the site must also be **included in Search generative AI features in Search Console**. The "Search generative AI control" has been available to all sites since 31 Aug 2026. **"Include" is the default**; a site can exclude itself.
  - Structured data is **not required** for AI features, and no special schema exists. `llms.txt` files are not used by Google Search.
  - Search Console has a **Generative AI performance report**.
  - Other controls: `nosnippet`, `data-nosnippet`, `max-snippet`, `noindex`.
  - `Google-Extended` (robots.txt token only) limits AI model training, including the models behind Search AI features, and grounding in other Google AI products such as the Gemini app. It is not a ranking signal and does not affect inclusion in Search.
  - Google plans to support a shared training-preference signal (`user-agent: __usage_ai-training`) in early 2027.
- **OpenAI:**
  - [O] OpenAI publishes separate IP lists for OAI-SearchBot, GPTBot and ChatGPT-User on openai.com.
  - [W] Their roles: ChatGPT search, training, and user-initiated visits, controlled separately in robots.txt. The documentation page itself was not opened.
- **Bing [W]:** recommends IndexNow, accurate sitemap `lastmod` and an AI Performance report. Page-level grounding preferences are new; sites using NOCACHE or NOARCHIVE must record a grounding preference **before 1 March 2027**, or those pages default to "allow".

---

## 3. Brand authority status

| Signal | State | Label |
|---|---|---|
| Name and identity | "The Medical Speaking Academy"; navy (#18283C, ink #101B2D) and gold (#B69A68). **The navy-and-gold identity already matches the brief** | [V] `globals.css` |
| Tagline | Site: "Your Expertise Deserves to Be Heard." Brief: "SPEAK WITH AUTHORITY. COMMUNICATE WITH EMPATHY. LEAD WITH CONFIDENCE." **Conflict: Owner decision B-1** | [V] |
| Flagship name | Site: "Medical Public Speaking Professional Programme". Brief: "THE ART OF MEDICAL PUBLIC SPEAKING & COMMUNICATION". **Owner decision B-1** | [V] |
| Positioning statement | Site: "teaching medical public speaking **and professional English communication**". Owner record (28 Nov): "a practical public-speaking programme, **not a medical English course**". Brief: adds clinical, patient and leadership communication | [V] · [R] |
| Founder | `/founder` page with placeholders; `verified: false` | [V] `src/content/founder.ts` |
| Faculty and reviewers | `/instructors` describes roles; no names. The A0 Lead Academic Reviewer selection is in progress (Revision 2 prepared, not approved) | [V] · [R] 16 Dec |
| Academic review | 7 of 36 items approved on 1 Dec (19%) | [R] |
| Credentials | No accreditation, no CME/CPD; the About page says so honestly | [V] |
| Proof | No testimonials, reviews, outcomes, case studies or press, which is correct for a product with no learners yet | [V] |
| Editorial | 2 articles by "The Academy Editorial Team"; no references; no editorial standards page | [V] |
| Off-site presence | None found under the exact name | [W] |

**Assessment [A]:** for a healthcare audience, the strongest authority signals are named, verifiable people, cited sources, and transparent scope and limits. The Academy currently has the third. The A0 reviewer appointment is therefore also the most important **brand** milestone, not only an academic one.

---

## 4. Lead-generation status

| Element | State | Label |
|---|---|---|
| Contact form | Name, email, topic (10 options), message, required consent, honeypot, rate limit 5 per 10 minutes. Sends email via Resend **only if configured**; otherwise it answers "not configured" honestly. **No storage, no CRM** | [V] `src/app/api/contact/route.ts` |
| Waitlist or "notify me" | None | [V] |
| Newsletter and marketing consent | None. Register item MK-01 (e-marketing consent) is open | [V] |
| Lead magnet | None | [V] |
| Qualification | Only the topic field; no role, country, timeline or organisation size | [V] |
| Institutional enquiry path | Topic "partnerships" only; no team or licence page | [V] |
| Campaign attribution | No UTM capture; no analytics | [V] |
| Cookie consent | Banner with necessary, analytics (GA4) and marketing categories; can be reopened. **No analytics or marketing script exists**, so the banner is ready but unused | [V] `cookie-consent.tsx` |
| Sales path | `/register` creates an account; no purchase, checkout or entitlements. Sales gated at 36/36 | [V] · [R] |

**Assessment [A]:** the honest first conversion is **"Join the waitlist"**, with separate, optional marketing consent. "Buy" is not possible yet, and "Apply" implies selection that does not exist.

---

## 5. Advertising readiness

**Verdict: not ready. This is correct at this stage.**

| Gate | State |
|---|---|
| Product purchasable | No. Sales only at 36/36 approvals [R] |
| Landing pages tell the truth | No (SEO-01) [V] |
| Conversion tracking with consent | Not built [V] |
| Intent-specific landing pages | None; one general home page [V] |
| Ad accounts, budgets, creative | None; no approval to spend [R] |
| Policy review per platform | Started (below); not complete |

**Platform notes.** Recheck all of these before any campaign.
- **Google Ads [O]:**
  - "Health" is a sensitive interest category in personalised advertising.
  - The May 2025 update says this category excludes "content directed at healthcare professionals in their professional capacity". The ban on targeting users based on sensitive health conditions is unchanged.
  - The Healthcare and medicines policy covers medicines, medical services and similar; a speaking course is not among them **[A]**.
  - Professional education for doctors is therefore likely acceptable **[A]**. **Targeting must avoid health-condition signals.**
- **ChatGPT ads [O]** (ad policies v1.8, updated 21 Dec 2026):
  - During the rollout, ads are mainly limited to consumer categories, **including "digital products or education"**.
  - Ads for regulated medical products, services, or prevention, diagnosis or treatment claims are restricted.
  - No ads appear alongside conversations focused on sensitive health issues.
  - A professional speaking course makes no medical claim, so it may fit the education category **[A]**. Its placements would still avoid health conversations.
  - [W] Countries, ages and plans without ads are described in OpenAI's help pages (not opened); third-party sources disagree on the countries.
  - **Treat as not available** until an account review confirms eligibility.
- **LinkedIn [W]** (search summaries only):
  - It is the most natural channel for a professional audience (job title, function, industry).
  - Healthcare ad rules apply.
  - Education ads involve a non-discrimination certification.
  - Targeting on health data is not allowed.
- **Meta [A]:** detailed targeting based on health topics has been restricted since 2022. Verify before use.

---

## 6. Privacy and compliance gaps relevant to growth

**No compliance claim is made here. Every point is a question for qualified advisers.**

The repository's own register (`docs/compliance/COMPLIANCE_REGISTER.md`, 27 Nov 2026) lists 61 items:

| Status | Items |
|---|---|
| Compliant | 9 |
| Partially | 30 |
| Not implemented | 6 |
| Not applicable | 3 |
| Requires legal review | 13 |

The growth work would add the following:

| ID | Gap | Severity | Label |
|---|---|---|---|
| PC-01 | Public claims that no longer match the product. Misleading-claims risk; register item CON-04 | **Critical** | [V] · [R] |
| PC-02 | Analytics and advertising tags must load **only after consent**. Ad measurement in the EEA usually needs Google Consent Mode or an equivalent. **Adviser:** the Polish implementation of the ePrivacy rules | High | [A] |
| PC-03 | Marketing email needs separate prior consent, records of consent and easy withdrawal (MK-01). **Adviser:** Polish electronic-marketing rules | High | [V] register · [A] law |
| PC-04 | New processors (email platform, CRM, analytics, ad platforms) need data processing agreements (GDPR-06 not implemented), transfer safeguards and updates to the privacy notice and the record of processing | High | [V] |
| PC-05 | Lead forms must not invite health or patient data. Qualification fields must stay minimal: role, country, talk date, organisation | High | [Rec] |
| PC-06 | A DPIA is not done (GDPR-05). Profiling for lead scoring may raise the bar. **Adviser** | Medium | [V] · [A] |
| PC-07 | Reviews and testimonials, once collected, need consent and disclosure of whether they are verified. **Adviser:** EU consumer rules on reviews | Medium | [A] |
| PC-08 | Comparisons with named competitors need legal review before publication | Medium | [A] |
| PC-09 | Any AI chat or AI feature on the site needs clear AI disclosure. **Adviser:** EU AI Act transparency obligations and their current timetable | Medium | [A] |
| PC-10 | Accessibility: WCAG 2.2 AA (ACC-02). **Adviser:** whether the European Accessibility Act applies to this business at its size | Medium | [V] register · [A] law |
| PC-11 | Price display, once approved: total price, VAT, currency; any discount needs a "prior price" reference under EU price-indication rules. **Adviser** | Medium | [A] |

---

## 7. Competitor overview

Detail and sources are in `COMPETITOR_ANALYSIS.md`. All [W], from search summaries on 23–25 Dec 2026.

| Group | Examples | What they have that the Academy lacks |
|---|---|---|
| Presentation courses for doctors, with credit | ISC Medical (UK); Medmastery; AAPL; AMA Ed Hub; MIMS; Penn "Presentation Mastery for Healthcare Professionals" (2026); GWU | CME/CPD credit, named faculty, established brands, some live elements |
| Specialty society courses | European School of Oncology "Medical Talk Mastering" (on demand since May 2025) | Society reach and credibility |
| Scientific presentation courses | Nature Masterclasses, iBiology, Udemy, university PhD courses | Free samples, institutional licences |
| English for medical professionals | XuetangX / Capital Medical University; Specialist Language Courses (100 h, 80 CPD points); EF; tutor marketplaces; independent coaches | Language focus; mostly clinical English, not conference speaking |
| Clinical communication programmes | HSE Ireland National Healthcare Communication Programme; RCP; NHS Professionals; BDA | Institutional channels; the clinical communication the brief wants |
| AI patient simulation | Cornell MedSimAI (pilot); Dartmouth AI Patient Actor (free for non-profit educators) | AI simulation, mainly for students and clinical communication |
| **The Owner's own second product** | Doctor Speaker Lab (separate since 16 Dec) [R] | **Same audience and same search phrases** |

**White space [A], based on [W]:** we found no offer that combines all four of these:
1. conference-level public speaking for doctors;
2. presenting **and handling Q&A in English as a second language**;
3. a self-paced structure with rehearsal;
4. an international (not one-country) audience.

---

## 8. Highest-value search opportunities

The full map is in `KEYWORD_RESEARCH.csv`.

**Update, 25 Dec 2026 (B-3, split by topic):** the topics of ranks 1, 2, 3 and 7, and parts of 5 and 6, are covered by approved Doctor Speaker Lab guides. The Academy's own topics are listed in `DECISIONS_LOG.md` (T1–T6). The table below is the original baseline.

- **No volumes were measured.** Ranking uses: fit with the decided curriculum × difference from competitors × likely buying intent × evidence the Academy can provide.
- **Volumes must come from** Google Keyword Planner, Search Console and Bing Webmaster Tools once accounts exist.

| Rank | Cluster | Example queries | Why | Label |
|---|---|---|---|---|
| 1 | Presenting research at international conferences | "how to present research at an international medical conference", "10-minute conference presentation structure", "oral abstract presentation tips" | Event-driven need; matches lessons L17–L19 and the existing article; informational content that can earn citations | [A] |
| 2 | Q&A and difficult questions | "how to answer questions after a presentation", "handling hostile questions at a conference" | Matches L20–L22; few doctor-specific resources found | [A] |
| 3 | Presenting in English as a second language | "presenting in English as a non-native speaker", "intelligibility not accent", "phrases for presenting research in English" | Strongest differentiator; matches L04–L06 and the existing article. **Avoid the head term "medical English course"**: it brings clinical-English buyers (exam preparation, patient talk) | [A] |
| 4 | Course and commercial intent | "public speaking course for doctors", "presentation skills course for physicians", "online presentation skills course for healthcare professionals" | Buying intent; established competitors; **overlaps with Doctor Speaker Lab** | [A] |
| 5 | Teaching and leadership talks | "grand rounds presentation tips", "how to present at a department meeting", "M&M presentation tips" | Matches L25–L26; good for institutional interest | [A] |
| 6 | Media and public communication | "media interview tips for doctors", "how doctors explain research to the public" | Matches L23–L24; small but authoritative | [A] |
| 7 | Speaking anxiety (doctor-specific) | "fear of public speaking doctor", "conference presentation nerves" | Matches module 1; must not drift into mental-health advice | [A] |
| — | Clinical and patient communication | "communication skills course for doctors", "breaking bad news training" | **Outside the current curriculum.** Crowded with CPD and institutional providers. Only if the Owner widens the scope (B-2) | [A] |

---

## 9. Highest-value individual segments

These are hypotheses: there is **no customer data yet**. Validate them through waitlist answers and interviews.

| Segment | Trigger | Fit with current curriculum | Who pays | Reach | Value |
|---|---|---|---|---|---|
| **I-1:** non-native English-speaking doctors and researchers with an accepted abstract or invited talk | Deadline (congress date) | Very high | Self, or study budget | Societies, LinkedIn, congress season | **Highest** [A] |
| **I-2:** residents, fellows and early-career researchers (first international talk, job talk, PhD defence) | Career step | High | Self (price-sensitive) | Universities, LinkedIn, search | High [A] |
| **I-3:** consultants moving into leadership or teaching (grand rounds, department meetings, teaching) | New role | Medium–high (modules 10–11) | Self or employer | LinkedIn, hospital L&D | High [A] |
| **I-4:** clinicians facing media or public talks | Invitation | Medium (L23–L24) | Self | LinkedIn, PR networks | Medium [A] |
| **I-5:** international medical graduates in Anglophone systems (UK, Ireland, Gulf, Nordics) | Relocation | Medium; their priority is often clinical English and exams | Self | Communities, recruiters | Medium; **risk of the wrong intent** [A] |
| **I-6:** clinicians wanting patient communication | Workplace need | **Not covered** | Employer | Institutions | Only after B-2 [A] |

---

## 10. Highest-value institutional segments

**Prerequisites not built [V]:** none of these can be served today. They need:
- group licences and seats;
- invoicing and VAT handling;
- data processing agreements;
- a security and privacy pack;
- an accessibility statement;
- usually CME/CPD credit.

| Segment | Fit | Main barrier | Value |
|---|---|---|---|
| **N-1:** medical societies and congress organisers (speaker preparation for presenters, especially non-native speakers) | Very high | Partnership credibility (named reviewers); no CME | **Highest**: one partner reaches many I-1 learners [A] |
| **N-2:** universities and medical schools (PhD and research programmes) | High | Procurement; academic credibility | High [A] |
| **N-3:** hospitals and training programmes (postgraduate education, leadership development) | Medium–high | Licences and invoicing; often want CPD and live elements | Medium–high [A] |
| **N-4:** recruiters and onboarding programmes for international doctors | Medium | Intent mismatch (clinical English) | Medium [A] |
| **N-5:** pharmaceutical and medtech medical affairs (speaker training) | Medium | **Independence and compliance risk**: industry speaker programmes are heavily regulated; reputational risk for an independent academy | **Caution**: Owner decision [A] |

---

## 11. Priority implementation backlog

**Every item needs Owner approval.** Items touching the repository also need approval to change it: the Doctor Speaker Lab brief (16 Dec 2026) said not to touch the MSA repositories, and the MSA gates OG-0 and OG-IMPL are not approved [R].

**Effort** is working time for Claude, excluding the Owner's review time:
- S: under half a day;
- M: 1–2 days;
- L: 3–5 days;
- XL: over a week.

| ID | Item | Business value | Complexity | Dependencies | Effort | Priority | Risks | Verification |
|---|---|---|---|---|---|---|---|---|
| **G-01** | Correct public facts (T-13 to T-26): pages, FAQ, pricing card, meta descriptions, Course JSON-LD; remove the price and `Offer` | Prevents misleading claims; correct AI answers from day one | Medium | B-1, B-2, B-3; approved wording; repo permission | M | **Critical** | Wording drift from decisions | Rendered-HTML claims scan for superseded phrases; Owner sign-off |
| **G-02** | Positioning and messaging decision pack (tagline, flagship name, scope, MSA vs DSL) | Everything else depends on it | Low (writing), high (decision) | Owner time | S | **Critical** | Choosing scope beyond what the course delivers | Owner decision recorded with date |
| **G-03** | Fix the sharing image (`og:image` in `pageMetadata`) | Every LinkedIn share shows a visual | Low | Repo permission | S | High | None significant | Crawl shows `og:image` on all indexable pages |
| **G-04** | Render FAQ answers in HTML | FAQ content visible to all crawlers; structured data matches the page | Low | Repo permission; G-01 wording | S | High | Small layout change | Answer text present in HTML with scripts removed |
| **G-05** | Entity foundation: Organization schema (logo, `sameAs`, contact point), consistent name and description across profiles, a LinkedIn page | Consistent identity for search and AI | Low–medium | Verified details; profiles created by the Owner | S–M | High | Inconsistent details across sites | Schema validator; manual profile check |
| **G-06** | Waitlist with double opt-in, separate marketing consent and minimal qualification fields; storage and email platform chosen | First owned audience; validates segments | Medium | B-5 (tool), PC-03/04 (adviser), privacy notice update | M | High | Consent errors; over-collection | End-to-end test; consent record; deletion test |
| **G-07** | Measurement: consent-gated analytics, event plan, UTM capture into the waitlist, Search Console and Bing Webmaster Tools | Decisions on data, not guesses | Medium | B-4 (tool), domain, PC-02 | M | High | Tags loading before consent | Tag check before and after consent; test events |
| **G-08** | Hide or rewrite out-of-scope pages (`/speaking-studio`, `/ai-teachers`, `/instructors`, `/founder`) until true | Removes thin and wrong pages | Low | B-2; repo permission | S | High | Losing pages the Owner wants later | Sitemap and `noindex` check |
| **G-09** | Editorial standards page, author and reviewer model, references for articles | Authority (E-E-A-T) for a medical audience | Medium | A0 reviewer appointment (for names); Content Standard | M | High | Publishing names before consent | Page review; references resolve |
| **G-10** | Content cluster 1 (after B-3, 25 Dec: Academy cluster A1, presence; originally presenting research internationally) (pillar plus 6–8 articles, from approved lessons only) | Main organic and AI-citation asset | Medium–high | G-01, G-09; approved lessons | L | High | Repeating unapproved lesson content | Owner approval per article; reference check |
| **G-11** | Content cluster 2 (after B-3, 25 Dec: Academy clusters A2–A5; originally presenting and Q&A in English as a second language) | Differentiator | Medium–high | As G-10 | L | High | Drifting into "medical English course" intent | As G-10 |
| **G-12** | AI crawler policy in robots.txt (search vs training) | Control over AI use of content | Low | B-7 | S | Medium | Blocking AI search by mistake | Rendered robots.txt; Bing and Search Console tests |
| **G-13** | Course JSON-LD corrections (workload, description, no Offer), `BreadcrumbList`, Article `dateModified` and author | Accurate rich data | Low | G-01 | S | Medium | None significant | Rich Results Test after launch |
| **G-14** | Small fixes: `lang="en-GB"`, sitemap `lastmod`, robots for `/login` and `/register`, title lengths | Hygiene | Low | Repo permission | S | Low | None | Crawl comparison |
| **G-15** | AI recommendation benchmark, baseline and quarterly | Measures AI visibility honestly | Low | Live site; Owner runs or approves running prompts | S per run | Medium | Results vary by session; personalisation | Fixed prompt set; dated logs |
| **G-16** | Institutional page and enquiry path (for N-1 and N-2) | Larger contracts | Medium | B-6; licences not built; DPA template | M | Medium | Promising what cannot be delivered | Owner and adviser review |
| **G-17** | Paid search and LinkedIn pilot (small, capped) | Faster learning once sales open | Medium | 36/36 sales gate; G-01, G-06, G-07; ad policy register; budget approval | M | Low now; High after the sales gate | Spend without conversion; policy rejection | Pre-launch policy check; capped budget; weekly report |
| **G-18** | Partnerships with societies and congresses (speaker-preparation offer) | Highest-leverage channel | High | Named reviewers; institutional offer; legal | XL | Medium (start conversations after G-09) | Credibility gap before reviewers are named | Signed agreement (Owner) |

---

## 12. Proposed 90-day roadmap (summary)

Detail is in `90_DAY_IMPLEMENTATION_ROADMAP.md`. Day 0 is the date the Owner approves the plan.

| Weeks | Stage | Outcome | Gate to pass |
|---|---|---|---|
| 0–2 | **Decide** | Positioning, scope, MSA vs DSL, tools (B-1 to B-8) | Owner decisions recorded |
| 1–4 | **Truth** | G-01, G-03, G-04, G-08, G-13, G-14 in a branch; claims scan green | Owner approval of wording and of the repo change |
| 3–6 | **Foundations** | Domain and hosting (if approved); Search Console and Bing; consent-gated measurement; entity profiles; waitlist | Adviser input on consent and processors |
| 5–10 | **Authority content** | Editorial standards; clusters 1 and 2 (first 6–10 pieces, from approved lessons); first benchmark run | Owner approval per article |
| 8–13 | **Learn** | Waitlist answers analysed; segment validation; institutional page draft; ad policy register; paid pilot **plan only** | Sales gate decides whether a pilot can run |

**Not in the 90 days unless the gates open:** paid campaigns, price publication, checkout, institutional sales.

---

## 13. Baseline matrix (Part 2 of the brief)

The ten sections the brief asks for, each item classified.

| Part 2 section | Key items (severity) |
|---|---|
| **1. Current state** | Not live; no domain or analytics (High, [V]). Course 7/36 approved on 1 Dec (Critical for sales, [R]). Platform built to superseded rules (High, [R]) |
| **2. Strengths** | Technical SEO base, security headers, accessibility gate, honest stance on credentials and testimonials, a clear legal and compliance register, a navy-and-gold identity that already matches the brief, a differentiated niche ([V]) |
| **3. Technical gaps** | SEO-02 sharing image (High); SEO-03 FAQ HTML (High); SEO-04 domain and webmaster tools (High); SEO-08/09/10 (Low) |
| **4. SEO gaps** | SEO-01 facts (Critical); thin content: 2 articles (High); no clusters or internal-link hubs (High); out-of-scope pages (Medium); titles (Medium) |
| **5. AI discoverability gaps** | Wrong facts would be learned (Critical); weak entity data (High); no answerable reference content (High); no crawler policy (Medium); no benchmark (Medium) |
| **6. Lead-generation gaps** | No waitlist or consented list (High); no qualification or attribution (High); contact form not stored (Medium); no institutional path (Medium) |
| **7. Ad readiness gaps** | Not purchasable (Critical while it lasts); no tracking (High); no intent landing pages (High); policy register incomplete (Medium) |
| **8. Compliance risks** | PC-01 (Critical); PC-02 to PC-05 (High); PC-06 to PC-11 (Medium). No compliance conclusions |
| **9. Commercial opportunities** | I-1 and N-1 (highest); the second-language Q&A niche; content that earns citations; partnerships |
| **10. Priorities** | Decide → Truth → Foundations → Authority → Learn; paid reach only after the sales gate |

---

## 14. What can start now, and what needs approval

**Done in the working area after the baseline (25 Dec 2026; no repository change, nothing published):**
- **All 18 deliverables drafted.** The later drafts assume the recommended Owner options and say where they would change.
- **Decision pack** `DECYZJE_WLASCICIELA_B1-B8_pl.md`, including corrected wording proposals for G-01 (site description, navigation, FAQ).
- **Technical patch** for G-03, G-04 and parts of G-13 and G-14, tested in a scratch copy:
  - type check, lint and production build pass;
  - 18 of 18 indexable pages now have a sharing image (before: 0);
  - FAQ answers are in the HTML and work without JavaScript;
  - no new accessibility violations;
  - a dry run shows it applies cleanly to the repository.
  See `patches/README.md`.

**Can still start now (working area only):** article outlines for clusters K1, K3 and K7 from approved lessons; the lead-magnet drafts (one-page PDFs).

**Needs Owner approval before any work:**
- any change to the repository, including applying the tested patch: G-01, G-03, G-04, G-08, G-12, G-13 and G-14 are each small, but each is a repository change;
- creating `docs/growth/` inside the repository; for now this folder lives only in the working area;
- domain, hosting, Search Console, Bing, analytics, email platform or CRM accounts;
- publishing any page, profile or article;
- any spend, ad account or campaign;
- contact with any society, university, partner or reviewer.

**Needs advisers:** PC-02 to PC-11.

---

## 15. Owner decisions required

**Decided on 25 December 2026:** B-1 (a), B-2 (a), B-3 (a), B-4 (b), B-5 (b), B-6 (b), B-7 A, B-8 (b). B-3 was refined the same day: 14 Doctor Speaker Lab guides approved on 22 December cover several of the clusters below, so the Academy now writes only on other topics (split by topic). See `DECISIONS_LOG.md`.

| ID | Decision | Options | Why it matters |
|---|---|---|---|
| **B-1** | Tagline and flagship name | (a) keep the site's; (b) adopt the brief's; (c) new wording | Every page, the schema, ads and profiles |
| **B-2** | Scope | (a) public speaking only, as decided on 28 Nov; (b) add clinical and patient communication; (c) add institutional live workshops; (d) an AI simulation feature | (b)–(d) reverse recorded decisions (self-service, no instructors, preferably no AI at launch) and need new content, review and legal work |
| **B-3** | Relationship between MSA and Doctor Speaker Lab | (a) different audiences and keywords (for example MSA for institutions and conference speakers, DSL for self-paced individuals); (b) one brand; (c) pause one | Avoids two products competing for the same searches and buyers |
| **B-4** | Measurement tool | GA4 with consent mode; or a privacy-friendly EU analytics tool; or both | Consent design, processors, costs |
| **B-5** | Waitlist and email platform | Store in Supabase plus a transactional email service; or a marketing email platform | Consent records, deliverability, processors |
| **B-6** | Institutional offer | Now (enquiry only) or later | Page content and promises |
| **B-7** | AI crawler policy | Allow AI search crawlers, allow or refuse training crawlers | Visibility versus content reuse |
| **B-8** | Repository permission | Allow work in a branch for G-01, G-03, G-04, G-08, G-13 and G-14, and the `docs/growth/` folder | Lifts, for these items only, the "do not touch the MSA repositories" instruction of 16 Dec |

---

## 16. Sources

**Repository [V]:**
- `src/lib/seo.tsx`, `src/lib/site.ts`, `src/app/layout.tsx`, `src/app/robots.ts`, `src/app/sitemap.ts`, `src/app/opengraph-image.tsx`;
- `src/components/marketing/pricing-card.tsx`, `src/components/layout/cookie-consent.tsx`, `src/app/api/contact/route.ts`;
- `src/content/faq.ts`, `src/content/articles.ts`, `src/content/founder.ts`, `src/content/curriculum.ts`, `src/app/globals.css`;
- `docs/compliance/COMPLIANCE_REGISTER.md`, `docs/compliance/RISK_REGISTER.md`, `docs/curriculum/APPROVAL-REGISTER.md`;
- local build evidence: `evidence/rendered-pages.json`, `evidence/ux-check.json`.

**Owner records [R]:**
- planning folders of 28 Nov to 1 Dec 2026 (`accelerated-programme-2026-12-01/ACCELERATED-MASTER-PLAN.md`, `COMMERCE-IMPLEMENTATION-PLAN.md`);
- `doctor-speaker-lab-app/PROJECT_BOUNDARIES.md` (16 Dec 2026).

**Web.** [O] = read directly on 25 Dec 2026; all others [W] = search summaries on 23–25 Dec 2026, page not opened:
- **Bing:**
  - [Webmaster Guidelines](https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a)
  - [Your content, your choice: preferences for training and grounding](https://blogs.bing.com/search/2026/10/your-content-your-choice-clearer-preferences-for-training-and-grounding/)
  - [AI Performance](https://www.bing.com/webmasters/help/ai-performance-9f8e7d6c)
  - [New AI Preferences](https://www.bing.com/webmasters/help/new-ai-preferences-2t1cc16d)
- **Google:**
  - [O] [Optimizing your website for generative AI features on Google Search](https://developers.google.com/search/docs/appearance/ai-features) (updated 2 Dec 2026)
  - [O] [Control how your content is used for generative AI at Google](https://developers.google.com/search/docs/fundamentals/gen-ai-controls) (updated 24 Nov 2026)
  - [O] [Google common crawlers: Google-Extended](https://developers.google.com/search/docs/crawling-indexing/google-common-crawlers)
  - [O] [Search generative AI control (Search Console Help)](https://support.google.com/webmasters/answer/16908024)
  - [O] [Healthcare and medicines policy](https://support.google.com/adspolicy/answer/176031)
  - [O] [Restricted targeting in personalised advertising](https://support.google.com/adspolicy/answer/143465)
  - [O] [Update to the Personalized advertising policy (May 2025)](https://support.google.com/adspolicy/answer/16258024)
- **LinkedIn:** [Advertising Policies](https://www.linkedin.com/legal/ads-policy)
- **OpenAI:**
  - [O] [Ad policies](https://openai.com/policies/ad-policies/) (v1.8, 21 Dec 2026)
  - [O] Crawler IP lists: https://openai.com/searchbot.json, https://openai.com/gptbot.json, https://openai.com/chatgpt-user.json
  - [Ads in ChatGPT](https://help.openai.com/en/articles/20001047-ads-in-chatgpt)
- Competitor sources are listed in `COMPETITOR_ANALYSIS.md`.
