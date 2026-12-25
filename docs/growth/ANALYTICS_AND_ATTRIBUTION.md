# Analytics and attribution plan

**Status:** draft for Owner review, 25 December 2026, prepared by Claude (AI). Based on Owner decision B-4 (b) of 25 December 2026: an EU analytics tool without cookies at the start, GA4 only before paid campaigns. **Whether any tool may run without consent is for the adviser to decide (PC-02). Nothing has been installed.**

---

## 1. Questions the data must answer

| Question | Measure | Source |
|---|---|---|
| Are the right pages indexed and seen? | Indexed pages, impressions, clicks by query and page | Google Search Console; Bing Webmaster Tools |
| Do AI answers use and cite us? | Generative AI report in Search Console [O]; Bing AI performance [W]; benchmark scores | Search Console, Bing, `AI_RECOMMENDATION_BENCHMARK.md` |
| Which content brings the right people? | Sign-ups by landing page and source; role and country mix | Analytics + waitlist |
| Does the waitlist work? | Form start → submit → confirm rates | Analytics + e-mail platform |
| Which channels pay back? (after sales open) | Enrolments and revenue by source; cost per enrolment | Checkout + analytics + ad platforms |

---

## 2. Tools

| Tool | Role | When | Consent |
|---|---|---|---|
| Google Search Console | Search and AI-feature visibility | R2 (domain verified) | Not on the site |
| Bing Webmaster Tools | Bing and Copilot visibility; IndexNow | R2 | Not on the site |
| EU analytics tool (B-4) | Visits, sources, events | R2 | Adviser to confirm (PC-02) |
| E-mail platform (B-5) | Confirmations, opens, clicks, unsubscribes | R2 | Consent at sign-up; open tracking per adviser |
| GA4 with consent mode | Link to Google Ads conversions | Only before the first campaign | Consent required |
| Ad platform tags (LinkedIn, Meta) | Conversions | Only during approved campaigns | Consent required |

---

## 3. Event plan

Names in `snake_case`. No personal data in event properties.

| Event | When | Properties |
|---|---|---|
| `page_view` | Each page | `page_type` (home, programme, guide, pillar, faq, waitlist, legal) |
| `cta_click` | Any main call to action | `cta_id`, `page_type` |
| `guide_read_75` | 75% scroll on a guide | `cluster` |
| `faq_open` | A question is opened | `question_id` |
| `resource_request` | Lead-magnet form submitted | `resource_id` |
| `waitlist_start` | First field focused | `form_id` |
| `waitlist_submit` | Form submitted | `form_id`, `role` (list value only) |
| `waitlist_confirm` | Double opt-in link clicked | `form_id` |
| `contact_submit` | Contact form submitted | `topic` (individual, institution, other) |
| `checkout_start` | After the sales gate | — |
| `purchase` | After the sales gate | `value`, `currency` (no personal data) |

---

## 4. Campaign tagging (UTM)

| Parameter | Rule | Examples |
|---|---|---|
| `utm_source` | Platform or partner, lower case | `linkedin`, `google`, `newsletter`, `society-xyz` |
| `utm_medium` | Type | `organic-social`, `cpc`, `email`, `partner` |
| `utm_campaign` | `yyyy-mm-theme` | `2027-03-research-talk` |
| `utm_content` | Variant | `checklist-a` |

**Capture:** the waitlist stores first-touch and last-touch source, medium and campaign with the sign-up, only as part of the consented record.

---

## 5. Channel grouping

| Channel | Rule |
|---|---|
| Organic search | Referrer is a search engine |
| AI assistants | Referrer such as chatgpt.com, perplexity.ai, copilot.microsoft.com, gemini.google.com, claude.ai [A: confirm in real data] |
| Organic social | `utm_medium=organic-social` or a social referrer |
| E-mail | `utm_medium=email` |
| Partners | `utm_medium=partner` |
| Paid | `utm_medium=cpc` or `paid-social` |
| Direct | No referrer and no UTM |

Some AI assistants send no referrer, so their visits may appear as Direct [A]. The "How did you hear about us?" field and the benchmark help to fill that gap.

---

## 6. Attribution approach

Volumes will be small, so complex models would mislead.

1. **First touch** (what brought them first) and **last touch** (what came before the sign-up), both stored on the record.
2. **Self-reported source** from the form.
3. **Quarterly review** comparing the three; decisions use the pattern, not single numbers.

---

## 7. Privacy and data handling

- Collect the minimum; no personal data in analytics events or URLs.
- Analytics and marketing tags follow the consent banner where consent is required (adviser).
- IP addresses not stored in full where the tool allows it.
- Retention periods per tool set by the Owner with the adviser, not chosen here.
- The privacy and cookie notices list every tool before it goes live.

---

## 8. Quality checks before launch

- Banner test: no tag requiring consent loads before consent; tags load after consent; withdrawal works.
- Each event fires once, with the right properties (test page).
- UTM values reach the waitlist record.
- Search Console and Bing verified; sitemap submitted; Search generative AI control left on "Include" (B-7) [O].
