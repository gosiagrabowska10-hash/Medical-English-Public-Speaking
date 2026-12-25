# Brand and entity guide

**Status:** draft for Owner review, 25 December 2026, prepared by Claude (AI). Based on Owner decision B-1 (a) of 25 December 2026: the current tagline and name are kept. `[[OWNER: …]]` marks facts only the Owner can supply; nothing has been guessed.

**Purpose:** search engines and AI assistants build a picture of an organisation (an "entity") from the facts they find. If those facts are consistent everywhere, the Academy is recognised and described correctly. This guide is the single source for those facts.

---

## 1. Canonical facts

| Field | Value | Status |
|---|---|---|
| Legal or trading name | [[OWNER: legal form and name]] | Needed before any profile or invoice |
| Public name | The Medical Speaking Academy | [V] in the site configuration |
| Short name | Medical Speaking Academy | [V] |
| Abbreviation | Avoid "MSA" in public copy: it has many other meanings [A] | [Rec] |
| Tagline | Your Expertise Deserves to Be Heard. | [V]; B-1 |
| Programme name | Medical Public Speaking Professional Programme | [V]; B-1 note on "Professional" |
| Description (25 words) | An independent online academy that teaches doctors and medical professionals who speak English as a second language to present, speak and answer questions with confidence at international meetings. | Proposal (G-01) |
| Founded | [[OWNER: date]] | Needed |
| Founder | [[OWNER: name and verified biography, only with consent]] | The founder page holds placeholders today [V] |
| Country of operation | [[OWNER]] | Needed |
| Contact | [[OWNER: e-mail address for the public]] | Empty in the site configuration by design [V] |
| Website | [[OWNER: domain]] | No domain yet [V] |
| Language | British English (`en-GB`) | Technical patch sets `lang="en-GB"` |

---

## 2. Approved descriptions (proposals)

Use these word for word across the site, profiles and directories, once approved.

- **Short (about 25 words):** see the table above.
- **Medium (about 50 words):** The Medical Speaking Academy is an independent online academy for doctors and medical researchers who speak English as a second language. Its self-paced programme covers preparing and delivering conference talks, explaining data and uncertainty, and answering questions, through 30 lessons and 6 practical workshops.
- **Long (about 100 words):** add, after the medium text, what the certificate is and is not: "Participants who complete the programme receive a Certificate of Completion issued by the Academy. It is not a university qualification and carries no external accreditation or CME/CPD credit." Then one sentence on the editorial standard, once it exists (G-09).

**Depends on:** the final G-01 wording (B-2 a decided on 25 December 2026).

---

## 3. Claims: allowed and not allowed

| Topic | Allowed | Not allowed |
|---|---|---|
| Quality | "Practical", "structured", "based on published communication research" **only where an article cites it** | "World's best", "leading", "number one", "proven", "guaranteed" |
| Credentials | "Certificate of Completion issued by the Academy" | Accreditation, CME/CPD, "certified", "qualification", university equivalence |
| People | Named reviewers or authors **only with written consent and a real role** | Invented experts, stock photos presented as staff |
| Social proof | Real testimonials with documented consent and no material omissions | Invented, paid or edited reviews; partner logos without agreement |
| Features | What the product contains on the day | AI coaching, live sessions, instructor feedback (not in the self-service model) |
| Outcomes | "Practise", "prepare", "learn to" | Career, publication, acceptance or income results |
| Health | Professional communication for medical audiences | Any health-condition or treatment claim |

---

## 4. Voice and tone

- **Calm, precise, collegial.** The reader is a busy, highly educated professional.
- **British English:** programme, organisation, colour, licence (noun), practise (verb).
- **Plain words, short sentences.** One idea per sentence; active voice.
- **Evidence over enthusiasm:** a reference or an example instead of an adjective.
- **Respect for non-native speakers:** "intelligibility, not accent"; never mock or "fix" accents.

---

## 5. Visual identity (already in the site)

| Element | Value | Source |
|---|---|---|
| Midnight (text, dark backgrounds) | `#101b2d` | `globals.css` [V] |
| Navy | `#18283c` | [V] |
| Gold (accent) | `#b69a68` | [V] |
| Gold deep (small text on light backgrounds) | `#7a6235` | [V] |
| Gold light (on dark) | `#d6c39d` | [V] |
| Ivory (background) | `#f7f4ee` | [V] |
| Headings | Cormorant Garamond | `layout.tsx` [V] |
| Body | Inter | [V] |
| Logo | Text mark "MSA" in a frame, plus the name. **No logo image file exists** [V] | Needed for the Organization schema and profiles: square PNG or SVG, at least 512×512 px [Rec] |
| Sharing image | 1200×630, midnight background, tagline | `opengraph-image.tsx` [V] |

---

## 6. Organization structured data (template)

To replace the current minimal schema once the facts exist (G-05). Do not publish with placeholders.

```json
{
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  "name": "The Medical Speaking Academy",
  "alternateName": "Medical Speaking Academy",
  "url": "[[OWNER: https://domain]]",
  "logo": "[[OWNER: https://domain/logo.png]]",
  "description": "[[approved 25-word description]]",
  "slogan": "Your Expertise Deserves to Be Heard.",
  "foundingDate": "[[OWNER: YYYY-MM-DD]]",
  "contactPoint": {
    "@type": "ContactPoint",
    "contactType": "customer support",
    "email": "[[OWNER: public e-mail]]",
    "availableLanguage": ["en"]
  },
  "sameAs": ["[[LinkedIn page URL, once created]]"]
}
```

---

## 7. Profiles checklist

Create only with Owner approval, with the same name, description, logo and link everywhere.

| Profile | Priority | Note |
|---|---|---|
| LinkedIn company page | High | Main professional channel for doctors and societies [A] |
| Google Search Console and Bing Webmaster Tools | High | Not public profiles, but they confirm ownership |
| YouTube channel | Later | Only once there are videos to publish |
| Wikipedia or Wikidata | Not now | Requires independent coverage; creating it for ourselves is not appropriate |
| Review sites | Not now | Only after real learners exist |

---

## 8. Consistency check (each quarter)

1. Search the name in Google and Bing; note what appears.
2. Ask the benchmark prompts in `AI_RECOMMENDATION_BENCHMARK.md` (brand prompts).
3. Compare every profile against section 1; correct differences at the source.
