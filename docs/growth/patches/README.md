# Technical patch: G-03, G-04, G-13 (part), G-14 (part)

**Status:** tested in a scratch copy of commit `8817f5d`, then applied in branch `growth/technical-fixes` on 25 December 2026 (Owner decision B-8 b). **Not merged into `main`**; merging is a separate Owner decision.

Scope: 7 files; 39 lines added, 25 removed.

The patch changes **no wording** that a visitor reads, apart from the FAQ answers now being part of the page's HTML. It does not depend on the positioning decisions B-1 to B-3, so it can go first.

## What it changes

| Item | File | Change | Why |
|---|---|---|---|
| G-03 | `src/lib/seo.tsx` | Adds the shared image (`/opengraph-image`, 1200×630, with alt text) to `openGraph.images` and `twitter.images` in `pageMetadata()` | Next.js 16 merges metadata **shallowly**: a page-level `openGraph` object replaces the inherited one, so pages lost the root image (docs: `generate-metadata.md`, "Merging") |
| G-04 | `src/components/ui/accordion.tsx` | Replaces the Radix accordion with native `<details>`/`<summary>`; same classes, same heading level (`h3`), same plus-to-cross icon | Radix renders closed answers only after a click, so answers were not in the HTML; they were only in the FAQPage JSON-LD. Native elements also work without JavaScript |
| G-13 | `src/lib/seo.tsx` | Removes `courseWorkload: "P10W"` from the Course schema | `courseWorkload` means study effort, not calendar length. The correct value needs an approved effort figure |
| G-13 | `src/app/(site)/blog/[slug]/page.tsx`, `src/content/articles.ts` | Optional `updated` date per article; `dateModified`, `image` and `og:modified_time` | Freshness and complete Article data |
| G-14 | `src/app/sitemap.ts` | Article `lastmod` uses `updated` when present | Accurate freshness signal |
| G-14 | `src/app/layout.tsx` | `lang="en-GB"` | Matches British English content and `og:locale` |
| G-14 | `src/app/robots.ts` | `/login` and `/register` no longer disallowed; non-standard `Host` line removed | Crawlers must be able to fetch a page to read its `noindex` |

**Not in this patch** (they depend on Owner decisions): G-01 public facts, the Course description, the price and `Offer`, G-08 out-of-scope pages, static-page `lastmod` (needs real dates), title lengths.

## Verification (scratch copy, 25 Dec 2026)

| Check | Result |
|---|---|
| `npm run typecheck` | Pass |
| `eslint src` | Pass |
| `next build` (production) | Pass |
| Rendered crawl, 24 URLs | 18 of 18 indexable pages have `og:image` and `twitter:image` (before: 0 of 18, except the not-found page) |
| `lang` attribute | `en-GB` on all pages |
| FAQ answers with scripts removed | Present; 9 `<details>`, each with an `h3` in `<summary>` |
| FAQ without JavaScript (phone size) | Opens and closes |
| axe-core on 7 key pages | 0 violations (same as before) |
| Visual check | Same layout; focus outline visible; icon turns into a cross when open |
| `git apply --check` against the real repository | Applies cleanly (dry run only; nothing written) |

Evidence: `../evidence/rendered-pages-patched.json`, `../evidence/ux-check-patched.json`.

## Review

The changes are in the branch's first commit. Before any merge, review the diff and run the repository's checks (`npm run lint`, `npm run typecheck`, `npm run build`, `npm run test:site`). Merge to `main` is a separate Owner decision.
