# Course Production Roadmap — The Medical Speaking Academy

**Type:** planning and audit document. Nothing in it has been produced, implemented or approved by being written here.
**Date:** 28 November 2026.
**Repository state reviewed:** commit `2b3f3c9` on `main`, plus the uncommitted working copy of `docs/curriculum/PUBLIC-SPEAKING-IMPLEMENTATION-PLAN.md`, which contains **Revision 9** of the implementation plan.

This roadmap rests on three sources, each re-checked against the source files:

- the Public Speaking Curriculum Audit (`PUBLIC-SPEAKING-CURRICULUM-AUDIT.md`, commit `11f79d9`);
- the implementation plan rev9 (“rev9”);
- the lesson and workshop source files themselves.

Where they disagree, the disagreement is listed in §8 for your decision. None is resolved here.

---

## 0. Sources inspected and how approval status was established

| Source | What it was used for |
|---|---|
| `src/content/curriculum.ts` | Titles, summaries and module outcomes of all 36 items; the published final rubric |
| `src/content/lessons.ts` | Schedule (week, minutes), which items are authored and which are `in_preparation` |
| `src/content/lessons/l01.ts`–`l12.ts`, `src/content/workshops/w1.ts` | Components of every authored item: sections, examples, phrase bank, exercise and model answer, quiz, assignment and criteria, demonstration text, resources |
| `public/materials/lessons/`, `public/materials/workshops/` | Which downloadable materials exist |
| `docs/curriculum/*` | Review documents and notes (L01–L12, W1), the pronunciation log, the audit, the plan rev9 |
| `docs/CONTENT_STANDARD.md` | The content standard and its statement on reference lessons |
| `src/components/course/lesson-text.tsx`, `video-player.tsx` | How outline-only items and unrecorded videos are shown to learners |

**How approval status was established.**
- **Repository record.** The repository has **no approval register**. In-repo evidence exists for L10 only (“approved by the Academy Owner in v3”, `review-notes-L10-L12-v4.md`) and for the “awaiting approval” status of L04–L06, L11, L12 and W1 (their review notes).
- **Owner's statements.** Approval of L01–L03 and L07–L09 rests on your statements during the project (26 November 2026), as recorded in the project notes. `CONTENT_STANDARD.md` still calls L01, L02, L03 and L07 “pending final approval”. This contradiction is item X1 in §8.

---

## 1. Curriculum status matrix (36 items)

**Status categories:**
- **A — Written and approved.**
- **B — Written, awaiting your approval.**
- **C — Partially written.**
- **D — Only outlined:** a title and a one-sentence summary in `curriculum.ts`, plus the module outcomes.
- **E — Not written at all.**

**Video:** every instructor video is *planned, not recorded*. No lesson or workshop video exists.

| # | Item | Module · week · minutes | Status | What exists | Open items on the existing content |
|---|---|---|---|---|---|
| 1 | L01 The Psychology of Speaking in a Second Language | M1 · W1 · 60 | **A** (per your statement; repo says pending, X1) | Full lesson: 5 sections, 3 examples, phrase bank 10, exercise with model answer, 6-question quiz, assignment with 4 criteria, handout PDF | Video not recorded; source verification open |
| 2 | L02 From Nervous Energy to Focused Presence | M1 · W1 · 60 | **A** (X1) | Full lesson (7 sections, phrase bank 10, 6-question quiz, assignment with 4 criteria), handout | Video not recorded; source verification open |
| 3 | L03 Building a Speaker Identity | M1 · W1 · 55 | **A** (X1) | Full lesson (6 sections, phrase bank 10, quiz, assignment with 4 criteria), handout | Video not recorded; source verification open; **Speaking Studio wording awaiting your side-by-side confirmation (A1–A3)**; instructor checkpoint (C9) without review guidance |
| 4 | L04 Intelligibility Before Accent | M2 · W1 · 60 | **B** (v3, “Revised — awaiting instructor approval”) | Full lesson (6 sections, phrase bank 8, quiz, assignment with 5 criteria), handout | Video; source and IPA verification open |
| 5 | L05 Stress, Rhythm and Medical Terminology | M2 · W2 · 65 | **B** (v3) | Full lesson, handout | Video; source and IPA verification open |
| 6 | L06 Spoken English for Presenters | M2 · W2 · 60 | **B** (v3) | Full lesson, handout | Video; source verification open |
| 7 | L07 Pace, Pause and Emphasis | M2 · W2 · 60 | **A** (X1) | Full lesson (phrase bank 11), handout | Video (only a player sample exists); source verification open; **Speaking Studio wording (A1–A3) pending** |
| 8 | L08 Voice Projection and Vocal Variety | M3 · W3 · 60 | **A** (your statement; no repo record) | Full lesson, handout | Video; source verification open |
| 9 | L09 Body Language and Presence | M3 · W3 · 55 | **A** (your statement; no repo record) | Full lesson, handout | Video; source verification open |
| 10 | **W1** Voice and Presence Lab | M3 · W3 · 120 | **B** (complete package awaiting your review) | Briefing (7 sections), 3 written model performances, 8 steps, 10 pressure cards, 6-criterion rubric, 5-question readiness check, Final Task, phrase bank 12. Four PDFs: Participant Workbook, Assessment Rubric, Pressure Cards, Facilitator Guide. Platform: Practice Rounds and instructor assessment implemented and tested. | **Peer-only facilitated route conflicts with C15** (to be reconciled in the W1 review); briefing and 3 model-performance videos not recorded |
| 11 | L10 The Core Message | M4 · W4 · 60 | **A** (approved in v3; repo record) | Full lesson, handout | Video; source verification open; checkpoint (C9) without review guidance |
| 12 | L11 Openings and Closings That Work | M4 · W4 · 60 | **B** (v4, final review candidate) | Full lesson, handout | Video; source verification open; checkpoint |
| 13 | L12 Slides as Visual Support | M4 · W4 · 55 | **B** (v4) | Full lesson, handout | Video; source verification open |
| 14 | **W2** Structure Clinic | M4 · W4 · 120 (C6: 150, not applied) | **D**, with a **detailed blueprint approved for planning** (C19, rev9) | Title, summary; blueprint in rev9 §2 | No learner content; no materials |
| 15 | L13 Why Stories Work in Medicine | M5 · W5 · 55 | **D** | Title, summary | Everything |
| 16 | L14 Ethical Case Narratives | M5 · W5 · 60 | **D** | Title, summary | Everything |
| 17 | L15 Knowing Your Audience | M6 · W5 · 55 | **D** | Title, summary | Everything |
| 18 | L16 Explaining Data, Risk and Uncertainty | M6 · W5 · 65 | **D** | Title, summary | Everything; checkpoint (C9) |
| 19 | L17 The Ten-Minute Research Talk | M7 · W6 · 65 | **D** | Title, summary | Everything; checkpoint (C9) |
| 20 | L18 Posters, Abstracts and Short Orals | M7 · W6 · 55 | **D** | Title, summary | Everything |
| 21 | L19 Panels, Chairing and Networking | M7 · W6 · 55 | **D** | Title, summary | Everything |
| 22 | **W3** Conference Simulation | M7 · W6 · 120 | **D** | Title, summary, format | Everything |
| 23 | L20 A Framework for Answering Questions | M8 · W7 · 60 | **D** | Title, summary | Everything |
| 24 | L21 Challenging and Hostile Questions | M8 · W7 · 60 | **D** | Title, summary | Everything |
| 25 | L22 Uncertainty and the Limits of Evidence | M8 · W7 · 55 | **D** | Title, summary | Everything |
| 26 | **W4** Unexpected Questions | M8 · W7 · 120 | **D** | Title, summary, format | Everything |
| 27 | L23 Key Messages and Media Preparation | M9 · W8 · 60 | **D** | Title, summary | Everything |
| 28 | L24 Interviews, Podcasts and Video | M9 · W8 · 60 | **D** | Title, summary | Everything |
| 29 | **W5** Media Interview Simulation | M9 · W8 · 120 | **D** | Title, summary, format | Everything |
| 30 | L25 Teaching and Interactive Lecturing | M10 · W8 · 55 | **D** | Title, summary | Everything |
| 31 | L26 Leadership Communication and Persuasion | M10 · W9 · 60 | **D** | Title, summary | Everything |
| 32 | L27 Deliberate Rehearsal | M11 · W9 · 55 | **D** | Title, summary | Everything |
| 33 | L28 Online Presenting and Recovery Skills | M11 · W9 · 60 | **D** | Title, summary | Everything |
| 34 | **W6** Group Coaching and Dress Rehearsal | M11 · W9 · 150 | **D** | Title, summary, format | Everything |
| 35 | L29 Preparing Your Final Keynote | M12 · W10 · 60 | **D** | Title, summary | Everything; gating checkpoint (proposal D-B3) |
| 36 | L30 Delivery, Questions and Reflection | M12 · W10 · 65 | **D** | Title, summary | Everything |

**Totals**

| Category | Count | Items | Planned minutes |
|---|---|---|---|
| A — written and approved | 7 | L01, L02, L03, L07, L08, L09, L10 | 410 |
| B — written, awaiting approval | 6 | L04, L05, L06, L11, L12, W1 | 420 |
| C — partially written | 0 | — | — |
| D — only outlined | 23 | L13–L30, W2–W6 (W2 with an approved planning blueprint) | 1,690 |
| E — not written at all | 0 | — | — |
| **Total** | **36** | | **2,520** |

Every slot has at least a title and a one-sentence summary, so no item is in category E. W2's blueprint is a planning document, not learner content, so W2 is not counted as partially written.

**Approved does not mean finished.** Every category A item still lacks its instructor video and has open source verification. L03 and L07 also carry pending Speaking Studio wording.

---

## 2. Missing content and materials

### 2.1 Items that exist (for comparison)

| Material | Exists for |
|---|---|
| Full lesson text, examples, phrase bank, common mistakes, reflection, references | L01–L12 |
| Exercise with model answer and self-check | L01–L12 |
| Knowledge check (6 questions; pass at least 5 of 6) | L01–L12 |
| Assignment with assessment criteria | L01–L12 (every lesson assignment is currently submitted without instructor review; there is no review workflow) |
| Lesson handout (PDF) | L01–L12 |
| Workshop briefing, steps, pressure cards, rubric, readiness check, Final Task | W1 |
| Participant Workbook, Assessment Rubric, Pressure Cards, Facilitator Guide (PDF) | W1 |
| Written model performances | W1 (3) |
| Review documents (Markdown and PDF) | L01–L12, W1 |

### 2.2 Missing for the items already written (L01–L12, W1)

| Missing | Items | Notes |
|---|---|---|
| Instructor demonstration videos | All 12 lessons | Option A: to be produced before the pilot |
| W1 briefing video and 3 model-performance videos | W1 | Planned |
| W1 reconciliation with C15 (instructor observation and feedback for every learner) | W1 text, Facilitator Guide, completion description | During the W1 review |
| Instructor review guidance for checkpoint assignments: what good looks like, an annotated exemplar, common errors, the feedback format | L03, L10, L11 (C9) | Not written. Exemplars must be fictional. |
| Assignment exemplars | L03, L10, L11 | Exercise model answers exist; assignment exemplars do not |
| Final Speaking Studio wording | L03, L07 | Awaiting your side-by-side confirmation (A1–A3) |
| Independent source verification | L01–L12, W1 | Open for all |
| Independent IPA verification | L04, L05 (and the L07 and W1 terms) | Checked against Cambridge and Oxford by the course author only |

### 2.3 Missing for W2 (blueprint approved for planning; no content)

Each component is to be written to the approved blueprint (rev9 §2):

- Briefing, including the answering guide and the listener-perspective disclosure for the independent route;
- pre-work templates P1–P5;
- Readiness Check (5 questions on L10–L12);
- performance logs;
- listener-check form;
- eight-criterion rubric with descriptors and examples;
- **W2 question deck** (understanding and relevance);
- role cards;
- Final Task;
- Participant Workbook;
- Facilitator (instructor) Guide with observer sheet;
- **Academy practice talk** (a clearly labelled fictional scenario, C17);
- briefing video;
- **model 5-minute performance with two questions** (video).

### 2.4 Missing for every outline-only lesson (L13–L30, 18 lessons)

The full content standard is missing for each:

- introduction and objectives;
- 5–7 sections with evidence and recommendation notes, using real references only;
- 3 illustrative examples (fictional or composite);
- phrase bank;
- demonstration description;
- common mistakes;
- reflection;
- exercise with model answer and self-check;
- 6-question knowledge check (at least 3 scenarios);
- assignment with criteria;
- handout;
- instructor video;
- **for substantive presentation tasks, simulated question sets** drawn from the stage deck (C16);
- **for the checkpoints L16, L17 and L29, instructor review guidance and exemplars**.

### 2.5 Missing for W3–W6 (4 workshops)

The W1-level package, written to each workshop's own outcomes (W3–W6 must not copy W1):

- briefing;
- steps and timing;
- realistic scenarios;
- readiness check;
- rubric with a Competent rule;
- Final Task;
- Participant Workbook;
- Facilitator Guide;
- observer sheet;
- briefing and model videos;
- **instructor observation and feedback for every learner (C15)**.

Workshop-specific materials:

| Workshop | Specific materials missing |
|---|---|
| W3 | Role cards (chair, reviewer, sceptical peer); **W3 question deck** (methods, results, limitations, clinical relevance); chair time cues; a **model 10-minute research talk** (video) |
| W4 | **Escalating question deck** with cards for out-of-scope questions, disagreement and uncertainty; questioner role cards; a **model Q&A sequence** (video) |
| W5 | Interviewer briefs; journalist role cards; bridging exercise; a model interview (video, if approved) |
| W6 | Dress-rehearsal protocol; group coaching structure; the final-format question set (at least two questions) |

### 2.6 Missing programme-level materials

| Material | Needed for | Status |
|---|---|---|
| **Approval register** recording the status, version and date of every item | Governance | Not present (X1) |
| Stage-specific **question decks** (W2, L17–L18, W3, L20–L22, W4, W5, W6, final examination) | C11, C12, C16 | None written |
| **Final examination package**: candidate guide, examiner guide, observer sheet, question guidance (including the out-of-scope question), timing procedure (10:30 stop), result form, moderation procedure | L29–L30, final | Not written; depends on rubric approval (D-C1, D-C2, D-C6) |
| Assessment policies: resits, appeals, moderation, record retention | Workshops and final | Not written (D-C4, D-C7) |
| Instructor calibration material: rubric training using fictional exemplar performances recorded with consenting performers | Consistent assessment across instructors | Not written; needs production and consent arrangements |
| Instructor feedback guide (the structured feedback format, with examples of useful and non-useful feedback) | C2, C9, C15 | Described in rev9 §3.5; not written |
| Model full-length keynote (8–10 minutes plus Q&A) | Final preparation | Not planned in rev9 (decision X10) |

---

## 3. Dependency map

### 3.1 Learning progression toward the final keynote and live Q&A

```
M1 Confidence (L01–L03) ──► M2 Intelligibility & spoken style (L04–L06)
          │                              │
          ▼                              ▼
M3 Delivery (L07–L09) ──────────────► W1  2–3-min extract, 3 rounds, pressure cards
                                          │
M4 Structure (L10 message → L11 edges → L12 slides) ──► W2  complete 5-min talk ×2,
                                          │               2 genuine questions each
                                          ▼
M5 Story (L13–L14) + M6 Audience & data (L15–L16)
                                          │
M7 Conference (L17 10-min talk, L18 5-min oral/poster, L19 panels) ──► W3  10-min timed talk,
                                          │                              ≥2 genuine probing questions
M8 Q&A (L20 framework → L21 challenge → L22 uncertainty) ──► W4  ≥6 escalating questions
                                          │
M9 Media (L23–L24) ──► W5 interview      M10 Teaching & leadership (L25–L26)
                                          │
M11 Rehearsal (L27 deliberate rehearsal, L28 online & recovery) ──► W6  full keynote rehearsal + questions
                                          │
M12 L29 keynote plan (gating, proposal) ──► L30 ──► FINAL: 8–10-min keynote + up to 7 min Q&A,
                                                    ≥3 genuine questions (≥1 outside expertise)
```

### 3.2 Hard dependencies (content cannot be written or run without them)

| Item | Depends on | Reason |
|---|---|---|
| W2 | L10, L11, L12, W1, L06; the blueprint (C19) | Message map, edges, slides, delivery and accuracy rules feed W2. L11, L12, W1 and L06 await approval. |
| L13–L14 | L11 (vignette and confidentiality rules), L12 | Storytelling builds on opening devices and confidentiality |
| L16 | L06, L07, L12 | Relative and absolute measures, numbers, data slides |
| L17 | L10–L12, W2, L15–L16 | The 10-minute talk extends the 5-minute structure |
| L18 | L11 (shortening), W2 | The 5-minute oral and the poster pitch |
| W3 | L17, L18, L15, L16, W2 | Timed 10-minute talk with probing questions |
| L20–L22 | W2, W3 (first Q&A experience) | The framework follows the first experience (rev9 §4) |
| W4 | L20, L21, L22 | Escalating questions need the three frameworks |
| W5 | L23, L24 (bridging from L20) | Media formats |
| W6 | L27, L28, and in practice everything | Dress rehearsal of the keynote |
| L29 | W6, final rubric approval | Keynote plan against the final rubric |
| L30 | L29; L01 speaking profile and L03 baseline | L01 says the profile is revisited in Module 12 |
| Final examination | L29, L30, W6, final rubric (D-C1, D-C2, D-C6), examination workflow, policies | — |

### 3.3 Soft dependencies (content can be written in parallel)

- **M5–M6 (L13–L16)** can be written in parallel with W2, since they depend only on approved or near-approved lessons.
- **M9–M10 (L23–L26)** depend little on M7–M8, apart from L20's bridging, and can be produced in parallel with M8.

---

## 4. Where speaking practice, human observation and individual feedback are needed

| Stage | Speaking practice | Human observation and individual feedback | Current status |
|---|---|---|---|
| L01–L12 | Self-recorded practice in most lessons (L03, L04, L05, L07, L08, L09, L10, L12, plus phrase practice) | Instructor review of the **written** checkpoint assignments L03, L10 and L11 (C9). No observation of speaking. | Written; review workflow not implemented |
| W1 | 3 recorded rounds; pressure cards; peers | **Instructor observes every learner's Round 3 and gives individual feedback (C15)**; Competent confirmed by an instructor | Written; C15 not yet reflected in W1's text; operational requirement |
| W2 | Complete 5-minute talk ×2 with slides | **Instructor leads, observes every performance, gives feedback after both performances** (C6–C8, C19) | Blueprint only |
| L13–L19 | Narrative (L13), explanation to two audiences (L15), risk explained aloud (L16), 10-minute talk rehearsal (L17), 5-minute oral and poster pitch (L18): **self-recorded**, with **two simulated questions after substantive presentation tasks (C16)** | Checkpoint reviews L16 and L17 (written) | Not written |
| W3 | 10-minute timed talk; moderated Q&A | **Instructor observation and feedback for every learner (C15)** | Not written |
| L20–L22 | Recorded answers to simulated deck questions (self-practice) | None (self-assessed), unless facilitated | Not written |
| W4 | Rapid-fire, escalating genuine questions | **Instructor feedback by answer type** | Not written |
| W5 | Recorded mock interview | **Instructor observation (C15)**, also when the journalist is a fellow participant | Not written |
| L27–L28 | Deliberate rehearsal of the keynote (self-recorded, with simulated questions) | None | Not written |
| W6 | Full keynote rehearsal + at least two genuine questions | **Instructor feedback**; proposed gate for the examination | Not written |
| Final | 8–10-minute keynote + up to 7 minutes of Q&A, at least 3 genuine questions | **Instructor assessment against the final rubric**, with moderation (proposal) | Rubric is a proposal; workflow not implemented |

**Observation.** The only performances observed by an instructor are W1–W6 and the final examination: seven occasions. Of these, only W3, W6 and the final examination involve a talk longer than 5 minutes. The first full-length keynote observed by an instructor is in W6, one week before the examination. This is a progression risk; see X9 and the recommendation in §6.

---

## 5. Proposed production roadmap

Each phase ends with your academic review. Nothing starts without your authorisation. **Platform work** (the feedback workflow, workshop-engine generalisation, the final-examination workflow) and **external production** (videos, instructors) run in parallel tracks and are listed separately in §5.9.

### Phase 0 — Governance and open decisions

- Decide the contradictions in §8.
- Create an **approval register** (X1).
- Decide whether to commit rev9 (X2).
- Confirm the remaining rev9 decisions that block content: D-A5, D-B3 and D-B4, and especially the rubric decisions D-C1, D-C2 and D-C6 before Module 12 is written.

### Phase 1 — Close the open approvals

- Your final review of L04–L06 (v3), L11–L12 (v4) and W1 (complete package).
- Revise W1 to reconcile it with C15.
- Confirm the L03/L07 Speaking Studio wording (A1–A3), side by side.
- Output: Modules 1–4 lessons and W1 approved.

### Phase 2 — W2 Structure Clinic

Prerequisites: Phase 1, and authorisation to write W2 in full.

- Full W2 content and the materials in §2.3, including the W2 question deck and the practice talk.
- Instructor review guidance for the L03, L10 and L11 checkpoints.
- Output: W2 written for your review.

### Phase 3 — Modules 5 and 6 (L13–L16)

Can start in parallel with Phase 2 once Phase 1 is done.

- Four lessons; L16 with checkpoint guidance.
- Simulated question sets for any substantive presentation task.

### Phase 4 — Module 7 (L17–L19, W3)

- L17 with checkpoint guidance and the question map.
- L18: the 5-minute oral and the 2-minute pitch, with simulated questions.
- L19.
- W3 with its role cards and question deck.

### Phase 5 — Module 8 (L20–L22, W4)

- Three Q&A lessons with simulated practice decks; questions outside one's expertise are named explicitly in L22.
- W4 with its escalating deck.

### Phase 6 — Modules 9 and 10 (L23–L26, W5)

Can run in parallel with Phase 5.

- Four lessons and W5, with instructor observation (C15).

### Phase 7 — Modules 11 and 12 (L27–L30, W6) and the final-examination package

Prerequisite: rubric decisions D-C1, D-C2, D-C6 and D-C7.

- L27–L28.
- W6.
- L29 (gating, if approved).
- L30, which closes the L01/L03 loop.
- The final-examination package (§2.6).

### Phase 8 — Programme consistency review

- Check the whole programme against the content standard and the plan's rules (C1–C19).
- Run a learner-journey walkthrough and check the curriculum summaries against delivered content (§8).

### 5.9 Parallel tracks (each needs its own authorisation)

| Track | Work | Needed before |
|---|---|---|
| Platform 1 | Lesson-checkpoint feedback workflow (rev9 §8.1) | Running L03, L10 and L11 reviews; the independent W2 route |
| Platform 2 | Workshop-engine generalisation; W2 platform support; W2 schedule change to 150 minutes (rev9 §8.2) | Running W2 on the platform |
| Platform 3 | Final-examination workflow (rev9 §8.3) | The first examination |
| External 1 | Video production (Option A) | The pilot |
| External 2 | Instructors: recruitment, calibration, scheduling | Any workshop with C15 observation; checkpoints; the final examination |
| External 3 | Video-conferencing tool, email provider, assessment policies (with legal review where needed) | Independent routes; notifications; the final examination |

---

## 6. Workload estimate and items requiring your academic approval

### 6.1 Production volume

| Work package | Count |
|---|---|
| Lessons to write | 18 (L13–L30) |
| Workshops to write | 5 (W2–W6) |
| Workshop to revise (C15) | 1 (W1) |
| Lessons awaiting approval | 5 (L04–L06, L11, L12) |
| Handouts to produce | 18 |
| Question decks | about 9 (W2, L17–L18, W3, L20–L22, W4, W5, W6, final) |
| Checkpoint review guides | 6 (L03, L10, L11, L16, L17, L29) |
| Final-examination package | 1 |
| Policies | at least 3 (resits, appeals, moderation and retention) |
| Videos (planned) | 30 lesson videos, 6 workshop briefings, 3 W1 model performances, and 3 further model performances: a 5-minute talk with questions, a 10-minute talk and a Q&A sequence. That is about **42 videos**, plus a full keynote exemplar if approved (X10). |

### 6.2 Review effort (planning estimate)

These are not measured figures. They are estimates based on this project's own history:

- L04–L06 went through 3 versions (v1–v3).
- L10–L12 went through 4 versions (v1–v4).
- W1 went through 2 structure versions, then a complete package that is still under review.

| Item type | Assumption | Your review effort (estimate) |
|---|---|---|
| Lesson | 2–4 review rounds, about 45–60 minutes each | about 1.5–4 hours per lesson → **27–72 hours for 18 lessons** |
| Workshop | 2–4 rounds, about 2–3 hours each | about 4–12 hours per workshop → **20–60 hours for W2–W6** |
| W1 reconciliation, final-examination package, policies | 1–3 rounds | about 8–20 hours |

The ranges are wide on purpose. Batching lessons by module, as done so far, reduces the effort per lesson. Instructor delivery time per learner is estimated in rev9 §3.5 (about 4.3–5.3 hours per learner); no instructor capacity is assumed.

### 6.3 Items requiring your academic approval

- **Content awaiting approval now:** L04, L05, L06 (v3); L11, L12 (v4); W1 (with C15 reconciliation); the L03/L07 Speaking Studio wording.
- **Content still to be written** (each needs approval): W2, L13–L30, W3–W6, the final-examination package, all question decks, checkpoint review guides, the practice talk, and video scripts before recording.
- **Assessment:** the final rubric (D-C1), pass standard (D-C2), distinction (D-C3), moderation (D-C4), timing bands (D-C6), appeals and resits (D-C7); rubrics and Competent rules for W3–W6.
- **Operational:** D-A5, D-B3, D-B4, D-D2, D-E1 (rev9 §10).

---

## 7. Can the planned curriculum deliver its promised final outcomes?

**Promised outcome:** a learner who independently prepares and delivers an 8–10-minute keynote-style scientific presentation in English and handles a live Q&A with genuine expert questions.

**Assessment: yes, conditionally.** The *design* — the 12-module outline as now constrained by rev9 C1–C19 — contains every element the outcome needs:

- confidence and intelligibility;
- delivery;
- structure and slides;
- storytelling and audience adaptation;
- data and uncertainty;
- conference formats;
- a progressive Q&A thread starting in W2;
- rehearsal;
- an instructor-assessed final examination.

It is a public-speaking programme, not an English course. It will deliver the outcome **only if all of the following hold**:

1. **The 23 outline-only items are written as performance-based content** (self-recorded practice with simulated questions in lessons; observed performances in workshops), not as reading and quizzes only. Today 67% of the programme's planned minutes are outline only (1,690 of 2,520).
2. **Instructor observation and feedback actually take place** in every workshop (C15), in the checkpoints (C9) and in the final examination. The workflows do not exist yet, and no instructor capacity is in place.
3. **The final rubric is approved and published** with visual communication and responsible interpretation assessed explicitly (C4). The rubric published today lacks both (X3).
4. **The performance ladder is followed:** 2–3 min (W1) → 5 min (W2) → 10 min (W3) → full keynote (W6) → final. The thinnest point is W6, where the first instructor-observed full keynote happens only one week before the examination (X9).
5. **Q&A preparation is in place before W3.** Learners meet probing questions about methods and limitations in W3 (Week 6) before L20–L22 teach the frameworks in Week 7. Only W2's short answering guide prepares them (X8).

If these conditions are met, the programme gives each learner at least seven instructor-observed performances with individual feedback, increasing in length and difficulty, and at least three genuine expert questions in the examination. That is a realistic basis for the promised outcome. Without conditions 1 and 2, it would not deliver it.

**What this assessment does not claim.**
- It does not claim measured learning gains, accreditation or external academic approval.
- It does not claim that any planned material or function already exists.

---

## 8. Contradictions and inconsistencies for your decision (not resolved here)

| # | Contradiction | Sources | Decision needed |
|---|---|---|---|
| **X1** | **Approval status is not recorded in the repository.** `CONTENT_STANDARD.md` says L01, L02, L03 and L07 are “pending final approval”. Your approvals of L01–L03 and L07–L09 exist only in the conversation record. L10's approval is recorded in a review note. | `docs/CONTENT_STANDARD.md` line 3; review notes | Create an approval register, and authorise correcting `CONTENT_STANDARD.md` |
| **X2** | **The committed implementation plan is rev1.** Rev2–rev9 exist only as an uncommitted working copy. The approved W2 blueprint (C19) is not in version control. | `git status`; commit `2b3f3c9` | Authorise committing rev9 |
| **X3** | **The published final rubric contradicts confirmed decision C4.** It has no criterion for visual communication and no criterion for responsible interpretation, and the methodology page publishes it. | `curriculum.ts` rubric; `/methodology`; rev9 C4, §5 | Approve the final rubric (D-C1, D-C2, D-C6) and authorise publication (D-E1) |
| **X4** | **The Module 12 outcome and the L30 summary call the final Q&A “simulated”.** Rev9 C12 and C16 require *genuine* questions in the final examination. | `curriculum.ts`: M12 outcome “Answer simulated audience questions”; L30 “the simulated Q&A” | Authorise a wording change, e.g. “Answer live expert questions” |
| **X5** | **The W2 summary differs from the approved blueprint.** The summary says “Rebuild one of your own presentations… then deliver the new opening and conclusion”. The blueprint has two complete 5-minute talks, three eligible topic formats plus the practice talk, and genuine questions. | `curriculum.ts` W2; rev9 §2, C19 | Authorise updating the W2 summary and format |
| **X6** | **W2's schedule length.** `lessons.ts` shows 120 minutes; C6 confirms 150. Week 4 would then rise from 295 to 325 minutes. | `lessons.ts`; rev9 C6 | Authorise the schedule change when W2 is implemented |
| **X7** | **Workshop descriptions predate C15.** The W6 summary calls itself “the programme's live group coaching session”, and `CONTENT_STANDARD.md` says “W6 is the live group coaching session”. Both imply a single instructor-led session, while C15 requires instructor observation in every workshop. The W1 format allows a peer-only route. The W5 summary allows “a fellow participant… as the journalist” without mentioning instructor observation. | `curriculum.ts` W1, W5, W6; `CONTENT_STANDARD.md` line 23; rev9 C15 | Authorise wording updates; reconcile W1 during its review |
| **X8** | **Q&A progression order.** W3 (Week 6) asks probing questions on methods, limitations and “I don't know” before L20–L22 (Week 7) teach the frameworks. Rev9 prepares learners only through W2's answering guide. | rev9 §4.2; schedule | Accept, or add an extended answering guide to W3 (W3 content, no new slot) |
| **X9** | **The first instructor-observed full keynote is in W6**, one week before the examination. There is little time for feedback and a repeat. | rev9 §4.2, §3.1; schedule | Accept, or require full self-recorded keynote rehearsals with simulated questions in L27–L28 (self-study, C16) before W6 |
| **X10** | **No full-length model keynote is planned.** Rev9's model performances end at a 10-minute talk and a Q&A sequence. | rev9 §2.14, §9; audit R5 | Decide whether to add a model 8–10-minute keynote with Q&A to the video package |
| **X11** | **The audit is partly superseded.** It reported present-tense video descriptions in five lessons (corrected in `2b3f3c9`), and proposed L09 and L12 as checkpoints (replaced by C9). It stays the historical record but no longer matches the current state. | Audit §1, §8; rev9 C9 | Mark the audit as superseded where applicable (an annotation, not a rewrite) |
| **X12** | **Speaking Studio references in approved lessons.** L03 and L07 refer to the Speaking Studio as a later stage; their final wording awaits your confirmation (A1–A3). The Studio is not built. | `l03.ts`, `l07.ts`; project decisions | Confirm the A1–A3 wording side by side |
| **X13** | **Public site pages describe planned functionality.** The Speaking Studio page and the methodology page describe the Speaking Studio's language and structure feedback and AI practice. These are planned, not implemented. These pages were deliberately left unchanged earlier. | `src/app/(site)/speaking-studio/page.tsx`, `methodology/page.tsx`; roadmap | Decide when to correct the public pages (outside curriculum content, but affects the rule that planned features are never described as existing) |
| **X14** | **Terminology: “simulation”.** The W3 summary describes a “simulated conference session”. Its questions are asked by other people (genuine under C16), but the word “simulated” could be confused with C16's simulated self-study questions. | `curriculum.ts` W3; rev9 C16 | Choose consistent wording, e.g. “conference simulation with live questions” |

---

## 9. Recommendations (for your decision; nothing has been implemented)

1. **Resolve X1–X4 first.** They concern what is approved, what is in version control and what is published.
2. **Close Phase 1 before writing new content.** Every later item builds on Modules 1–4 and W1.
3. **Write W2 next, then produce Modules 5–6 in parallel.** This uses the soft dependency in §3.3.
4. **Write each later workshop in the same phase as its lessons,** as done for W1, so its rubric and question deck match what the lessons teach.
5. **Settle the final rubric before Phase 7.** L29 and L30 depend on it.
6. **Plan instructor capacity and the feedback workflow early.** Without them, conditions 2 and 3 in §7 cannot be met, however good the content.

---

*End of roadmap. No content, code, schedule, rubric or assessment rule was changed in producing it.*
