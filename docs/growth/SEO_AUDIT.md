# SEO audit — The Medical Speaking Academy

**Date:** 25 December 2026 · **Status:** baseline audit, read-only · **Author:** Claude (AI), for the Academy Owner
**Scope:** the public website in the repository `gosiagrabowska10-hash/medical-english-public-speaking`, branch `main`, commit `8817f5d` (28 November 2026). The local checkout was confirmed identical to GitHub on 25 December 2026.

Nothing in the repository was changed. All checks ran on a copy in the working folder.

---

## 1. How this was checked

| Check | Method | Evidence |
|---|---|---|
| Source review | Read `src/app`, `src/lib/seo.tsx`, `src/lib/site.ts`, `robots.ts`, `sitemap.ts`, content files | file paths cited below |
| Rendered output | Production build of a copy (`next build`, Next.js 16.4.6) with the placeholder address `https://www.example.org`, served locally, 24 URLs fetched and parsed | `evidence/rendered-pages.json` |
| Speed, layout, accessibility | Chromium (Playwright) at 390 × 844 and 1366 × 900; axe-core with WCAG 2.0/2.1/2.2 A and AA rules on 7 key pages | `evidence/ux-check.json` |
| Framework behaviour | Next.js 16 documentation shipped in `node_modules/next/dist/docs` | cited where used |

**Limits:**
- The site is not deployed, so there is **no field data**: no Search Console, no Core Web Vitals from real users, no index coverage, no backlinks.
- Local timings exclude network latency. Treat them as a sanity check, not as Core Web Vitals.
- Automated accessibility checks find only part of WCAG issues. A manual screen-reader audit is still open (risk R4 in `docs/compliance/RISK_REGISTER.md`).

---

## 2. Current status in one paragraph

The site has a **good technical foundation** but is **not live and not indexed**. There is no production domain: `site.url` falls back to `http://localhost:3000`, and `.env.example` holds a placeholder. Every marketing page already has a title, description, canonical URL, Open Graph and Twitter tags. Private areas are excluded from indexing. Structured data exists for the organisation, the course, the FAQ and articles.

The blocking problems are **not technical**. Several public pages, the Course structured data and the FAQ describe features and rules that the Owner's later decisions have replaced or that do not exist (section 5). Publishing the site as it is would teach search engines and AI assistants wrong facts about the Academy.

---

## 3. What already works (verified)

| Area | Finding | Evidence |
|---|---|---|
| Rendering | All 18 indexable marketing and legal pages are prerendered as static HTML (no client-only rendering of main content) | build route list; `rendered-pages.json` |
| Titles and descriptions | Every page has a unique title (template `%s \| The Medical Speaking Academy`) and a meta description | `src/lib/seo.tsx` `pageMetadata()` |
| Canonical URLs | Present on every page, built from `NEXT_PUBLIC_SITE_URL` | rendered pages |
| Headings | Exactly one H1 on every page checked | `rendered-pages.json` |
| Private areas | `/app` layout sets `noindex, nofollow`; auth pages, `/preview/*` and `/design-system` are `noindex`; the 404 page is `noindex` | rendered pages; `src/app/(app)/layout.tsx` |
| robots.txt | Disallows `/app/`, `/preview/`, `/staff/`, `/api/`, `/login`, `/register`, `/design-system`, `/verify/`; points to the sitemap | `src/app/robots.ts`; rendered `/robots.txt` |
| XML sitemap | 16 static pages plus 2 articles; articles carry `lastModified` | `src/app/sitemap.ts`; rendered `/sitemap.xml` |
| Structured data | `EducationalOrganization` and `Course` (home), `Course` (curriculum, pricing), `FAQPage` (FAQ), `Article` (articles); valid JSON | rendered pages |
| Security headers | CSP, HSTS, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy, COOP | `next.config.ts` |
| Mobile layout | No horizontal overflow at 390 px on the 7 key pages | `ux-check.json` |
| Accessibility (automated) | 0 axe violations (WCAG 2.x A/AA rule set) on the 7 key pages at desktop size | `ux-check.json` |
| Layout stability | Cumulative Layout Shift 0 on all measured pages (local) | `ux-check.json` |
| Honesty signals | No fabricated testimonials, ratings, faculty, accreditation or CME/CPD claims; the About page says plainly that the Academy is not a university and has no external accreditation | `src/app/(site)/about/page.tsx`; `src/content/founder.ts` |

---

## 4. Rendered page inventory

Produced from the local build on 25 December 2026. "Words" counts visible words in the HTML, without scripts.

| Path | Status | Title (chars) | Description (chars) | H1 | Words | JSON-LD | robots | og:image |
|---|---|---|---|---|---|---|---|---|
| `/` | 200 | 90 | 198 | 1 | 1363 | EducationalOrganization, Course | index (default) | no |
| `/about` | 200 | 48 | 199 | 1 | 540 | — | index (default) | no |
| `/methodology` | 200 | 42 | 172 | 1 | 466 | — | index (default) | no |
| `/curriculum` | 200 | 79 | 216 | 1 | 1313 | Course | index (default) | no |
| `/ai-teachers` | 200 | 54 | 182 | 1 | 571 | — | index (default) | no |
| `/speaking-studio` | 200 | 66 | 143 | 1 | 462 | — | index (default) | no |
| `/pricing` | 200 | 51 | 181 | 1 | 404 | Course | index (default) | no |
| `/instructors` | 200 | 38 | 152 | 1 | 432 | — | index (default) | no |
| `/founder` | 200 | 42 | 140 | 1 | 418 | — | index (default) | no |
| `/faq` | 200 | 57 | 170 | 1 | 189 | FAQPage | index (default) | no |
| `/blog` | 200 | 73 | 153 | 1 | 263 | — | index (default) | no |
| `/blog/how-to-present-research-…` | 200 | 98 | 134 | 1 | 709 | Article | index (default) | no |
| `/blog/intelligibility-not-accent-…` | 200 | 106 | 143 | 1 | 545 | Article | index (default) | no |
| `/contact` | 200 | 38 | 125 | 1 | 165 | — | index (default) | no |
| `/privacy` | 200 | 45 | 113 | 1 | 963 | — | index (default) | no |
| `/terms` | 200 | 49 | 89 | 1 | 720 | — | index (default) | no |
| `/cookies` | 200 | 44 | 107 | 1 | 321 | — | index (default) | no |
| `/accessibility` | 200 | 81 | 129 | 1 | 626 | — | index (default) | no |
| `/register` | 200 | 51 | 61 | 1 | 209 | — | noindex, nofollow | no |
| `/login` | 200 | 38 | 57 | 1 | 162 | — | noindex, nofollow | no |
| `/preview/lesson` | 200 | 52 | 15 | 1 | 205 | — | noindex, nofollow | no |
| `/preview/studio` | 200 | 54 | 15 | 1 | 148 | — | noindex, nofollow | no |
| `/design-system` | 200 | 44 | 26 | 1 | 580 | — | noindex, nofollow | no |
| `/does-not-exist` | 404 | 67 | 182 | 1 | 6 | — | noindex | yes |

---

## 5. Findings

Priority scale: **Critical** (blocks launch or creates legal or reputational risk), **High**, **Medium**, **Low**.

### SEO-01 · Critical · Public facts contradict the Owner's later decisions

**Verified in the source:** `pricing-card.tsx`, `content/faq.ts`, `instructors/page.tsx`, `about/page.tsx` and `seo.tsx` (`courseSchema`) state, among other things:
- "One live group coaching session with an Academy instructor";
- "Human review of your final presentation against the published rubric", and that the final result is "approved by an authorised Academy assessor";
- "assessed as Competent" by an instructor (FAQ, certificate answer);
- "Academy Certificate of Completion with online verification";
- "Speaking Studio: record, review and analyse your presentations", "Simulation Centre", "Unlimited practice with six specialised AI teachers";
- "Initial, intermediate and final assessments"; "the ten-week duration of your cohort";
- price **PLN 1,490** in the page, the meta description and the Course JSON-LD `Offer`.

**Conflict:** the Owner decisions recorded in the planning folders between 28 November and 1 December 2026 replace these points:
- a self-service model with no required human instructors (28 Nov);
- no "Competent" status or any competence rating (28 Nov);
- no public verification page approved (30 Nov);
- no built-in recorder at launch (OD-W1-03, 30 Nov);
- preferably no AI dependency at the initial launch (30 Nov);
- the price is not to be published, and payments stay off;
- sales open only after all 36 lessons and workshops are academically approved (OD-W1-02, 30 Nov).

The read-only audits of 29–30 November already listed these conflicts as proposed fixes T-13 to T-26. **None is authorised yet.**

**Why it matters for growth:** search engines and AI assistants repeat what the site says. Wrong facts in page text and structured data become wrong answers about the Academy. Under consumer law they are also a misleading-claims risk (register item CON-04).

**Recommendation:** treat T-13 to T-26 as the first growth task. Approve the corrected wording, then apply it to pages, meta descriptions and JSON-LD together.

**Verification:** an automated claims scan of the rendered HTML and JSON-LD for the superseded phrases, then Owner sign-off.

> These decisions come from records dated 28 November to 1 December 2026. They must be reconfirmed before any page is changed.

### SEO-02 · High · Social sharing image missing on every content page

**Verified:** the root `opengraph-image.tsx` produces a 1200 × 630 image, but the rendered HTML of all 23 non-404 pages has **no `og:image`**. Only the 404 page has one.

**Cause:** `pageMetadata()` sets its own `openGraph` object. Next.js merges metadata shallowly, so the page-level `openGraph` replaces the inherited one, image included. See `node_modules/next/dist/docs/01-app/03-api-reference/04-functions/generate-metadata.md`, section "Merging".

**Effect:** links shared on LinkedIn, in messaging apps and in email previews show no image. LinkedIn is a primary channel for this audience.

**Fix:** add the shared image to `pageMetadata()`, or a per-section image.

**Verify:** after the change, the crawl shows `og:image` on every indexable page.

### SEO-03 · High · FAQ answers are not in the page HTML

**Verified:** on `/faq`, the answer texts are present only inside the JSON-LD and the framework's data payload, **not in the visible HTML**. Collapsed accordion panels are not rendered on the server. The visible page has 189 words. The pricing page uses the same component.

**Effect:**
- crawlers that do not run JavaScript, including many AI crawlers, see questions without answers;
- the `FAQPage` structured data then describes content that is not visible on the page.

**Fix:** render answers in the HTML and keep them visually collapsed (for example `<details>`, or an accordion that keeps closed content mounted).

**Verify:** the answer text appears in the HTML with scripts removed.

### SEO-04 · High · No production domain, Search Console or Bing Webmaster Tools

- There is no live address, so there is nothing to index.
- The site has no verification tags. There is no IndexNow support, which Bing recommends for fast change notification.

**Dependencies:**
- domain and hosting (not approved);
- the business identity that runs the site (not set up).

### SEO-05 · Medium · Course structured data is inaccurate

`courseSchema` in `src/lib/seo.tsx`:
- **Wrong field meaning:** `courseWorkload: "P10W"` gives ten calendar weeks, but the field means study effort (for example `PT40H`).
- **Superseded description:** it says "human-reviewed final assessment", which SEO-01 lists as replaced.
- **Price not approved:** it publishes an `Offer` with a price that is not approved for publication.
- **Missing:** a provider logo and the course language variant (`en-GB`).

**Fix:**
- correct the description and the workload;
- leave out `offers` until the price is approved and sales are open;
- add `BreadcrumbList` to inner pages.

### SEO-06 · Medium · Article signals are weak

- **Content:** there are 2 articles of 545 and 709 words, both by "The Academy Editorial Team".
- **Missing elements:** they have no named author or reviewer, no references, no `dateModified` and no image.
- **Titles:** they are 98 and 106 characters long. Search results show roughly the first 55–65, so the key terms should come first.

**Fix:**
- an editorial standards page;
- named, verified authors and reviewers once available;
- real references (the Content Standard already requires them for lessons);
- review dates.

### SEO-07 · Medium · Thin or placeholder pages are in the sitemap

`/founder` and `/instructors` honestly say that names and biographies will be published once verified. They are indexable and listed in the sitemap.

`/speaking-studio` and `/ai-teachers` describe features that will not exist at launch (see SEO-01).

**Fix:** `noindex` them and drop them from the sitemap until there is verified content, or rewrite them to the decided scope.

### SEO-08 · Low · robots.txt details

- `/login` and `/register` are both disallowed and marked `noindex`. A crawler that is disallowed cannot read the `noindex`, so the URLs can still appear without a snippet if they are linked. **Better:** allow crawling and keep the `noindex`.
- The `Host:` line is not part of the standard. Google ignores it; it is harmless.
- `User-Agent: *` allows **all** crawlers, AI training crawlers included. That is a business decision; see `AI_SEARCH_DISCOVERABILITY.md` §3.

### SEO-09 · Low · Language and locale signals

- `<html lang="en">`, while the content and `og:locale` are British English (`en_GB`). **Recommendation:** use `lang="en-GB"`.
- No `hreflang` is needed while the site has one language.

### SEO-10 · Low · Sitemap freshness

Static pages carry no `lastmod`. Bing's guidance asks for accurate `lastmod` values. Take them from content dates; never use the build time.

### SEO-11 · Low · Page weight (local measurement)

Each page load transferred about **1.05–1.34 MB** in **23–42 requests** (uncompressed local bodies). LCP was 96–348 ms locally and CLS was 0.

**Likely contributors:**
- two font families, including Cormorant Garamond in 3 weights × 2 styles;
- framework JavaScript.

**Next step:** after launch, check field data in Search Console before optimising.

### SEO-12 · Medium · Titles and positioning keywords

- The home title is 90 characters and leads with "Medical Public Speaking & English Communication for Doctors". That matches the site's current positioning.
- The growth brief describes a broader positioning (clinical communication, leadership, AI simulation) and a different tagline.
- Keywords must follow the **decided** positioning (Owner decision B-1 in `00_BASELINE_AUDIT.md`), not the other way round.

---

## 6. Not checked here

- Live index coverage, backlinks and rankings: there is no live site.
- Field Core Web Vitals.
- Internal broken links across the whole student app. The app is private and `noindex`; its tests live in `tests/e2e`.
- Structured data validation in Google's Rich Results Test. That needs a public URL; the JSON parsed without errors.
