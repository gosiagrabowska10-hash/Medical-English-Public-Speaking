# Roadmap Academic Review — issues X1–X14

**Type:** second-stage academic and curriculum review. Recommendations only. **No file was modified, no content was written and nothing was committed** in producing this review.
**Date:** 28 November 2026.
**Reviewed against:**
- `COURSE-PRODUCTION-ROADMAP.md` (uncommitted);
- the implementation plan **rev9** (the uncommitted working copy of `PUBLIC-SPEAKING-IMPLEMENTATION-PLAN.md`);
- `PUBLIC-SPEAKING-CURRICULUM-AUDIT.md` (commit `11f79d9`);
- the source files listed in §6.

**Confirmed decisions are preserved.** Wherever a recommendation would change a confirmed decision (C1–C19) or the schedule, this is stated explicitly, and the change needs your approval.

**Classification categories used:**
- **Contradiction:** confirmed contradiction.
- **Missing:** missing content.
- **Sequencing:** sequencing problem.
- **Governance:** governance or approval problem.
- **Platform:** platform implementation gap.
- **Wording:** wording or documentation inconsistency.

---

## 1. Issue-by-issue review

### X1 — Approval status is not recorded in the repository

| | |
|---|---|
| **Problem** | The repository contains no record of which items are approved, in which version, or when. The approvals of L01–L03 and L07–L09 were given in our conversations (26 November 2026) and are not written down in the repository. Only L10's approval appears in a document. `CONTENT_STANDARD.md` still says the reference lessons L01, L02, L03 and L07 are “pending final approval”. |
| **Sources and decisions** | `docs/CONTENT_STANDARD.md` line 3; `docs/curriculum/review-notes-L10-L12-v4.md` (“L10 approved by the Academy Owner in v3”); `review-notes-L04-L06-v3.md`, `workshop-W1-review-notes.md` (awaiting status). Lesson specs carry `status: "ready"`, which means “written”, not “approved”. |
| **Classification** | **Governance** (primary); **Wording** (the stale line in `CONTENT_STANDARD.md`) |
| **Impact** | Not visible to learners today. The risk is internal: unapproved content could be published, approved content could be edited unknowingly, and the roadmap's status matrix rests on memory, not on a record. For an academy claiming academic rigour, the approval trail is part of its credibility. |
| **Recommendation** | 1. Create `docs/curriculum/APPROVAL-REGISTER.md`, with one row per item: version, commit, approval date, approver, status (written / awaiting / approved / approved with open items) and open items such as videos and source verification. 2. You confirm the historical approvals in it: L01, L02, L03, L07, L08, L09 and L10. 3. Correct line 3 of `CONTENT_STANDARD.md`. 4. From then on, every approval is recorded in the register in the same change as the approved content. |
| **Your approval needed?** | **Yes**: to create the register, to confirm the historical approvals, and to edit `CONTENT_STANDARD.md` |

### X2 — The approved planning documents are not under version control

| | |
|---|---|
| **Problem** | Commit `2b3f3c9` contains rev1 of the implementation plan. Revisions 2–9, including the approved W2 blueprint (C19) and decisions C6–C19, exist only as an uncommitted working copy, as do the roadmap and this review. If the container is reclaimed, they could be lost. |
| **Sources and decisions** | `git status` (the plan modified; the roadmap and this review untracked); C19 |
| **Classification** | **Governance** |
| **Impact** | Indirect but serious. The decisions that define W2 and the feedback model could be lost, and later work could be built on rev1. |
| **Recommendation** | Commit rev9, the roadmap and this review in one documentation-only commit, after you have reviewed this document, and push it. |
| **Your approval needed?** | **Yes**: you asked that nothing be committed without authorisation |

### X3 — The published final rubric does not meet confirmed decision C4

| | |
|---|---|
| **Problem** | C4 requires visual communication and slide presentation to be assessed explicitly. The published rubric (`curriculum.ts`, shown on `/methodology`) has eight criteria. None is visual communication, and none is responsible interpretation of evidence. It also gives 15% to “English fluency and intelligibility” and 10% to “Medical storytelling”. Rev9 §5 proposes ten criteria, but that is a working proposal (D-C1, D-C2, D-C6). |
| **Sources and decisions** | `src/content/curriculum.ts` (`rubric`); `src/app/(site)/methodology/page.tsx` (the rubric table); rev9 C4, §5, D-C1, D-C2, D-C6, D-E1 |
| **Classification** | **Contradiction** (between a confirmed decision and published material) |
| **Impact** | The **final examination requirements are not consistent** across the Academy's own materials (see the table below). A learner who studies the published rubric would prepare for criteria that will change, and would not expect slides or evidence interpretation to be assessed. Lessons written now (L13–L30) need a stable rubric to align their assessment criteria. |
| **Recommendation** | 1. Approve the rubric **structure and weights** (D-C1) before Modules 5–12 are written, so that lessons can be aligned. 2. Decide the thresholds (D-C2, D-C6) later, as rev9 suggests: after L13–L22 exist and after a W6 trial. 3. Update `curriculum.ts` and `/methodology` together (D-E1) once D-C1 is approved, marking the thresholds as provisional if they are not yet decided. |
| **Your approval needed?** | **Yes** (D-C1, D-C2, D-C6, D-E1) |

**Final-examination requirements across the Academy's materials (current state):**

| Requirement | `curriculum.ts` (M12, L29, L30) | Published rubric | Website | Rev9 (confirmed or proposed) | Platform |
|---|---|---|---|---|---|
| Duration 8–10 minutes | Yes (M12) | — | Yes (home, methodology) | **C1** | Not implemented |
| Q&A | “Answer **simulated** audience questions” (M12); “the **simulated** Q&A” (L30) | “Handling questions” 10% | “simulated Q&A” (methodology) | **C12**: genuine questions, up to 7 minutes, at least 3, at least 1 out-of-scope | Not implemented |
| Visual communication assessed | Not mentioned | **No criterion** | Not mentioned | **C4** (confirmed); 10% (proposal) | — |
| Responsible interpretation assessed | Not mentioned | **No criterion** | Not mentioned | 10% (proposal) | — |
| Format | “assessed by an Academy instructor” | — | “reviewed by an Academy instructor … written, timestamped feedback” (home) | **C13**: live delivery as standard; a recording shown live only as an approved adjustment | Workshop assessment bases exist; nothing for the final |
| Moderation | “human-reviewed final assessment” | — | “Final results are **approved by an authorised assessor**” (home) | Moderation is a **proposal** (D-C4) | Not implemented |
| Pass standard | Not stated | Not stated | Not stated | Proposal (D-C2) | — |

### X4 — The final Q&A is described as “simulated” in the curriculum

| | |
|---|---|
| **Problem** | The Module 12 outcome (“Answer simulated audience questions”) and the L30 summary (“the simulated Q&A”) call the final Q&A simulated. C12 and C16 require **genuine questions asked by another person** in the final examination. Under C16, “simulated” now has a specific meaning in this programme: deck questions answered alone in self-study. |
| **Sources and decisions** | `src/content/curriculum.ts` (M12 outcomes; L30 summary); `methodology/page.tsx` (“simulated Q&A”); rev9 C12, C16, §4.1, §5.7 |
| **Classification** | **Contradiction** (with C12 and C16); also **Wording** |
| **Impact** | A learner could read the final Q&A as self-practice or a role-play of lower stakes. That misstates the most demanding part of the final outcome, and it blurs the distinction between simulated and genuine questions that C16 requires. |
| **Recommendation** | Replace the wording in `curriculum.ts` and on `/methodology`. For example: M12 outcome “Answer live questions from expert questioners”; L30 summary “Final examination guidance, the live expert Q&A, and planning your continued development”; methodology “Your final 8–10-minute keynote and the live Q&A that follows…”. This is a wording change only; no rule changes. |
| **Your approval needed?** | **Yes** (learner-facing curriculum text) |

### X5 — The W2 summary does not match the approved blueprint

| | |
|---|---|
| **Problem** | The W2 summary in `curriculum.ts` says: “Rebuild one of your own presentations using the Academy structure, then deliver the new opening and conclusion.” The approved blueprint (C19) has two complete 5-minute talks with live slides, two genuine questions after each, a listener check, instructor feedback after both performances, and three eligible formats plus a fictional practice talk (C17). Its format line, “peer role cards; instructor feedback”, is partly consistent. |
| **Sources and decisions** | `src/content/curriculum.ts` (W2); rev9 §2, C6–C8, C17, C19 |
| **Classification** | **Wording** (the summary predates the blueprint); a **Contradiction** with C19 in substance |
| **Impact** | Learners and prospective learners would expect an openings-and-closings exercise, not their first complete scientific presentation. That undersells the workshop and misstates its requirements, including the need to prepare slides and a full talk in advance. |
| **Recommendation** | Update the W2 summary and format when W2 is written, or earlier if the curriculum page is to be published. For example: “Deliver a complete five-minute scientific presentation with live slides twice, answer two audience questions after each, and receive instructor feedback after both performances.” Format: “Instructor-led workshop (up to three learners) or a 40-minute live instructor session; Competent confirmed by an instructor.” |
| **Your approval needed?** | **Yes** |

### X6 — W2's scheduled length (120 minutes) differs from C6 (150 minutes)

| | |
|---|---|
| **Problem** | `lessons.ts` schedules W2 at 120 minutes; C6 confirms 150 minutes. Applying C6 raises Week 4 from 295 to **325 minutes**, the same as Week 9, and the programme total from 2,520 to 2,550 minutes. |
| **Sources and decisions** | `src/content/lessons.ts`; rev9 C6, §2.5, §12 |
| **Classification** | **Contradiction** (intentional and documented until implementation); **Platform** (the schedule is data) |
| **Impact** | Small for learners, but real: Week 4 becomes one of the two heaviest weeks. It holds three lessons, W2's 90–120 minutes of pre-work, and the 150-minute session. W2 itself is also the first complete-talk workshop. |
| **Recommendation** | Apply the change when W2 is implemented, as already planned. Make the Week 4 load visible in the W2 Briefing, including the pre-work time, so that learners can plan for it. No change to the module structure. |
| **Your approval needed?** | **Yes**: the schedule change, when implementation is authorised |

### X7 — Workshop descriptions and W1 predate the instructor-observation requirement (C15)

| | |
|---|---|
| **Problem** | C15 requires direct instructor observation and individual feedback in **every** workshop. Several descriptions say otherwise: |
| | **W1 content:** offers a **peer-only** facilitated route. |
| | **W1 format line:** “Facilitated live workshop or independent version; Competent status confirmed by an instructor”. |
| | **W6 summary:** “**The** programme's live group coaching session”. |
| | **`CONTENT_STANDARD.md`:** “W6 **is the** live group coaching session”. |
| | **Home page:** one “Group coaching session” card. |
| | **Instructors page:** instructors “lead the group coaching session”. |
| | **W5 summary:** allows “a fellow participant … as the journalist” without mentioning instructor observation. |
| | Together these imply a single instructor-led event. |
| **Sources and decisions** | `src/content/workshops/w1.ts`; `curriculum.ts` (W1, W5, W6); `docs/CONTENT_STANDARD.md` line 23; `src/app/(site)/page.tsx` lines 266–268; `src/app/(site)/instructors/page.tsx`; rev9 C2, C6, C15, §3.9 |
| **Classification** | **Contradiction** (W1's text versus C15); **Wording** (summaries, the content standard, the website) |
| **Impact** | **High.** Instructor observation is the core of the Academy's promise that learners practise and receive expert feedback. The current descriptions understate it to learners and could lead to W1 being delivered peer-only, which C15 forbids. Operationally, C15 means an instructor in **every** workshop session, six per learner. That must be reflected in instructor planning, and the workload estimate in rev9 §3.5 already assumes it. |
| **Recommendation** | 1. Reconcile W1 with C15 in the W1 review: instructor observation of every Round 3 and individual feedback; peer roles retained; and decide whether Workshop Completed requires that feedback. 2. Reword the W1, W5 and W6 summaries and formats, line 23 of `CONTENT_STANDARD.md`, and the home and instructors pages so that every workshop includes instructor observation. W6 remains the only *group coaching* session and the full dress rehearsal. 3. When W3–W6 are written, state the instructor's role in each step. |
| **Your approval needed?** | **Yes** (W1 content; learner-facing text; the content standard) |

### X8 — W3 expects difficult questions before the Q&A frameworks are taught

| | |
|---|---|
| **Problem** | W3 (Week 6) has probing questions on methods, results, limitations and clinical relevance from a chair, a reviewer and a sceptical peer, and introduces “I don't know — here is what we do know”. The frameworks for answering, for challenge and for uncertainty (L20, L21, L22) come in Week 7. Before W3, learners have only W2's one-page answering guide (rev9 §2.7) and L17's question map, which is not written. |
| **Sources and decisions** | `lessons.ts` (L20–L22 in Week 7, W3 in Week 6); `curriculum.ts` (W3 summary); rev9 §4.2 (stages 1–4), §2.7, C11 |
| **Classification** | **Sequencing** |
| **Impact** | **Medium to high.** Learners are assessed on Q&A in W3 (a Q&A criterion is planned) before being taught how to handle probing questions. Some will learn from the experience. Others, especially those anxious about speaking in a second language (Module 1), may have a discouraging first exposure to critical questions. It also weakens the pedagogical principle in rev9: method after first experience, but experience at an accessible level. |
| **Options** | **Option A (no schedule change; recommended).** Keep the slots and calibrate instead: (1) W3's questions stay probing but not hostile, with at most one uncertainty question and no hostile or out-of-scope questions; (2) W3's Briefing includes an extended answering guide previewing L20's *listen – clarify – answer – bridge* (W3 content, not a new lesson); (3) L17's question map includes prepared answers to the likely methods and limitations questions, practised with simulated deck questions (C16); (4) the W3 Q&A criterion is weighted as formative, not mandatory, in W3's Competent rule. Difficult, hostile and out-of-scope questions stay in L21, L22 and W4 as planned. **Option B (schedule change).** Move L20 into Week 6 before W3, so Week 6 has L17, L18, L20 and W3, and Week 7 has L19, L21, L22 and W4. This puts L20 (Module 8) in the week of Module 7. Rev9 states that module boundaries are preserved, so Option B **changes the order of lessons across modules** and needs your explicit approval. |
| **Your approval needed?** | **Yes**: either option; Option B also changes the schedule |

### X9 — Few complete-presentation opportunities before the final examination; keynote preparation comes after the dress rehearsal

| | |
|---|---|
| **Problem** | There are two linked problems. **(a) Practice:** after W2 (5 minutes, twice), the only instructor-observed complete talks are W3 (10 minutes, once, as the timing in rev9 §3.5 implies) and W6 (the full keynote, once), one week before the examination. Self-study complete talks are planned in L17 and L18, but L27–L28 are not defined as full keynote rehearsals. **(b) Sequencing:** L29 “Preparing Your Final Keynote — **topic selection**, the assessment rubric, and a final preparation plan” is in **Week 10**, *after* W6 (Week 9). W6 is “a full rehearsal of your final keynote”. Learners would rehearse a keynote whose topic, rubric and plan come only in the following lesson. |
| **Sources and decisions** | `lessons.ts` (W6 Week 9; L29 Week 10); `curriculum.ts` (L29 and W6 summaries); rev9 §3.3 (proposed L29/W6 gating, D-B3), §4.2 stage 9, §3.5; C1, C11, C16 |
| **Classification** | **Sequencing** (primary); **Missing** (no defined full-keynote rehearsals in self-study) |
| **Impact** | **High.** The final outcome is an 8–10-minute keynote with expert Q&A. Learners would have **one** observed full keynote (W6) and little time to act on its feedback. Choosing the topic and studying the rubric only after the dress rehearsal makes the dress rehearsal premature, and it contradicts the logic of the proposed L29/W6 gates. |
| **Recommendation** | 1. **Bring keynote preparation forward without new slots.** Topic selection, the rubric study and the keynote plan move into an existing earlier lesson. One option is **L27 (Deliberate Rehearsal, Week 9)**, which then rehearses *the keynote itself*. L29 becomes the post-W6 refinement, covering final changes from W6 feedback, logistics and the examination format. This changes the *planned scope* of L27 and L29 (outline only), not a written lesson. The alternative is swapping L29 and W6 in the schedule. 2. **Define the full-length self-study rehearsals:** in L27 and L28, at least two complete self-recorded keynote run-throughs (8–10 minutes), each followed by at least two simulated deck questions (C16), self-assessed against the final rubric. 3. **W6:** the full keynote plus at least two genuine questions, instructor feedback, and a targeted repeat of the weakest section. 4. **Earlier keynote topic:** ask learners to choose a provisional keynote topic as early as **L17** (the 10-minute talk), so that W3's 10-minute talk can be a first version of the keynote. This gives a five-step ladder for the same material: L17 draft → W3 (10 min, observed) → L27–L28 (full, self) → W6 (full, observed) → final. 5. Revisit the L29/W6 gating proposal (D-B3) in the light of the new order. |
| **Your approval needed?** | **Yes**: the scope of L27 and L29 (or the schedule swap); the self-study rehearsal requirements; the early topic choice; D-B3 |

### X10 — No complete model keynote or model expert Q&A

| | |
|---|---|
| **Problem** | Rev9's model performances end at a 5-minute talk with questions (W2), a 10-minute talk (W3) and a Q&A sequence (W4). There is no **complete 8–10-minute model keynote**, and no model of the **final-examination Q&A** (at least three genuine questions, including one outside the speaker's expertise or beyond the data). No video exists yet for any model performance. The only models today are W1's three written model performances. |
| **Sources and decisions** | rev9 §2.14, §9; audit R5; W1 `examples`; video Option A (all videos before the pilot) |
| **Classification** | **Missing** |
| **Impact** | **High.** Learners would be examined on a format they have never seen demonstrated. A model is especially important for second-language speakers, who benefit from seeing how a long talk is paced, signposted, closed and defended in English. |
| **Recommendation** | 1. Add to the planned materials **one complete model keynote (8–10 minutes) followed by a model expert Q&A** that meets C12: at least three genuine questions, one outside the speaker's expertise or beyond the data, with uncertainty handled honestly. It should be fictional, clearly labelled (in line with C17), annotated, and consistent with the L06 accuracy rules. 2. **Interim, available before any video:** a written, annotated script of the model keynote and a transcript of the model Q&A, written with Modules 11–12 and placed in L29 or L30 and the W6 pack. 3. Later, a video version as part of Option A, scripted from the approved written model and performed by consenting presenters. 4. Never present the model as real research or real data. |
| **Your approval needed?** | **Yes**: adding the material and its video to the production plan |

### X11 — The curriculum audit is partly superseded

| | |
|---|---|
| **Problem** | The audit (commit `11f79d9`) remains the historical record, but parts of it are now out of date. **Video wording:** it reports present-tense video descriptions in five lessons, which were corrected in `2b3f3c9`. **Checkpoints:** it proposed L09 and L12 as checkpoints, which C9 replaced. **Rubric and Q&A:** its recommendations R2–R8 have since been turned into decisions (C1–C19) or proposals in rev9. |
| **Sources and decisions** | `PUBLIC-SPEAKING-CURRICULUM-AUDIT.md`; `2b3f3c9`; rev9 C9 and the other confirmed decisions |
| **Classification** | **Wording** (documentation currency) |
| **Impact** | Low for learners. Internally, someone reading the audit alone could act on findings that are already resolved. |
| **Recommendation** | Do not rewrite the audit. Add a short dated **status note at its top** that points to rev9 and the approval register, and lists which findings are resolved or superseded. Alternatively, record this only in the approval register and leave the audit untouched. |
| **Your approval needed?** | **Yes** if the audit file is to be annotated; **No** if it is left unchanged |

### X12 — Speaking Studio references in approved lessons (L03, L07)

| | |
|---|---|
| **Problem** | **What the lessons say:** |
| | **L03 S6:** “in a later stage of the programme, the Speaking Studio will measure aspects such as pace and **filler words** for you”. |
| | **L07 S1:** “In a later stage of the programme, the Speaking Studio will calculate this for you and show where in the talk you accelerate.” |
| | **L07 assignment:** “**In Stage 4**, you will be able to record this passage in the Speaking Studio for **automatic analysis**.” |
| | **The problems:** |
| | (1) “a later stage of the programme” can be read as later in the learner's ten weeks, but the Studio is not built and has no date; |
| | (2) “Stage 4” is an internal project label, meaningless to learners; |
| | (3) the approved local-first Studio measures timing, pauses and speaking rate only; **filler words** need transcription, an external dependency with no approval to upload. |
| | The A1–A3 wording was approved in direction only and still awaits your side-by-side confirmation. |
| **Sources and decisions** | `src/content/lessons/l03.ts` line 66; `l07.ts` lines 29 and 222; `docs/product/INTERACTIVE_ROADMAP.md`; the earlier Speaking Studio decision (local-first; no uploads without an approved consent process); the A1–A3 decision |
| **Classification** | **Wording** (inconsistent with the approved local-first scope); **Governance** (an approved lesson with pending wording); **Platform** (the Studio is not built) |
| **Impact** | **Medium.** Learners in approved lessons are promised a tool and specific measurements (filler words) that do not exist and are not in the approved first version. |
| **Recommendation** | Present the A1–A3 wording side by side for your confirmation, as decided earlier. The new wording should: describe the Studio as a planned tool not yet available; limit the promised measurements to the approved local-first scope (timing, pauses, speaking rate); remove “Stage 4”; and keep the current manual method as the learner's actual instruction. |
| **Your approval needed?** | **Yes** (approved lessons; side-by-side confirmation) |

### X13 — Website descriptions present planned functionality as existing

| | |
|---|---|
| **Problem** | **Speaking Studio and Simulation Centre** (`speaking-studio/page.tsx`): |
| | The page says “Record your presentations, receive a transcript and measured delivery metrics, and practise in realistic conference, media and Q&A simulations”. |
| | It says “Your recording is securely **uploaded**, transcribed and analysed”, and lists language and structure feedback. |
| | It describes a Simulation Centre in which “The AI plays the chair, the journalist…”. |
| | None of this is built. **Uploading contradicts the confirmed rule that recordings stay on the learner's device** until a consent process, DPIA and processor agreements exist. |
| | **Home page:** “Each lesson combines … AI practice”, “AI analysis of what can be measured”, and “Your recording is transcribed and analysed for speaking pace, pauses, filler words and repetition”. It also says “Final results are **approved by an authorised assessor**”, while moderation is a proposal (D-C4). |
| | **Methodology:** “structured lessons, AI practice, realistic simulations and human assessment”; “AI teachers make frequent, personalised practice possible”; “simulated Q&A” (X4); and the published rubric (X3). |
| | **Instructors:** instructors “review submitted speaking assignments” (recordings are not submitted); a single “group coaching session” (X7). |
| | **Pricing metadata:** describes tuition of **PLN 1,490** “including AI practice, speaking analysis, group coaching and a human-reviewed final presentation”. Separately, the pilot decision says the price is not to be published. |
| | **AI teachers and FAQ:** six AI teachers described as practice partners; the platform shows “Opens in Stage 4”. |
| | **No page carries a “planned” or “not yet available” notice.** |
| | The repository does not show whether the site is publicly deployed. This review treats these pages as learner-facing, because they are. |
| **Sources and decisions** | `src/app/(site)/speaking-studio/page.tsx`, `page.tsx` (home), `methodology/page.tsx`, `instructors/page.tsx`, `pricing/page.tsx`, `ai-teachers/page.tsx`, `src/content/faq.ts`; the rule that planned materials and functionality are never described as existing; the Speaking Studio decision (local-first, no uploads); the pilot pricing decision; rev9 C12, C15, D-C4 |
| **Classification** | **Contradiction** (with confirmed decisions: no uploads; genuine final Q&A; price not published); **Wording**; **Platform** (features not built) |
| **Impact** | **High.** These pages describe the product a learner would pay for. Promising uploads, transcription, AI analysis, AI simulations and assessor approval that do not exist would misrepresent the offer, and it would contradict the Academy's own privacy design. It also sets expectations the course itself cannot meet: the lessons tell learners to record on their own devices. This review does not assess legal compliance. Whether the wording creates legal exposure is a question for qualified advisers. |
| **Recommendation** | 1. Before any public launch or pilot recruitment, rewrite these pages to distinguish **available now** (written lessons, quizzes, workshops with instructor observation, a human-reviewed final presentation once implemented) from **planned** (Speaking Studio, Simulation Centre, AI teachers), with clear “planned — not yet available” labels. 2. Remove upload and transcription claims, or state that recordings stay on the learner's device. 3. Remove or qualify “approved by an authorised assessor” until D-C4 is decided. 4. Align the final-examination wording with C1, C12 and C13. 5. Decide whether the pricing page should show a price at all, in line with the pilot decision. 6. Alternatively, keep these pages unpublished until the corrections are made. |
| **Your approval needed?** | **Yes** (learner-facing text; the pricing and pilot decision) |

### X14 — Inconsistent use of “simulated” and “simulation”

| | |
|---|---|
| **Problem** | Under C16, *simulated questions* are deck questions answered alone in self-study, and do not count as audience interaction. The curriculum and website use “simulated” or “simulation” for three different things: **live role-play with genuine questioners** (W3 “simulated conference session”, W4 and W5 “Facilitated simulation”); **AI role-play** that is not built (the “Simulation Centre”); and the **final examination Q&A** (“simulated Q&A”, X4). |
| **Sources and decisions** | `curriculum.ts` (W3, W4, W5 summaries and formats; M12; L30); `speaking-studio/page.tsx`, `methodology/page.tsx`; rev9 C12, C16 |
| **Classification** | **Wording** |
| **Impact** | **Medium.** Learners could believe that W3–W5 or the final examination are self-practice or AI-based, or that self-study simulated questions are equivalent to workshop Q&A. C16 explicitly forbids that equivalence. |
| **Recommendation** | Adopt a controlled vocabulary, recorded in `CONTENT_STANDARD.md`: **“simulated questions”** only for self-study deck questions (C16); **“live role-play”** or **“conference simulation with live questioners”** for W3–W5; **“live expert Q&A”** for the final examination; and **“Simulation Centre (planned)”** for the future AI feature. Apply the vocabulary when each item is next edited, and immediately on learner-facing pages (X13). |
| **Your approval needed?** | **Yes** (the vocabulary; learner-facing text) |

---

## 2. Cross-cutting checks requested

| Check | Finding | Issues |
|---|---|---|
| Progression W1 → W6 → final | The planned ladder has the right shape: 2–3 min → 5 min (×2) → 10 min → full keynote → final. But the full keynote is observed only once, keynote preparation comes after the dress rehearsal, and the material changes at each step. | X9 |
| Enough complete presentations before the final | **Not yet.** Observed complete talks: W2 (×2, 5 min), W3 (×1, 10 min), W6 (×1, full). Self-study full keynote rehearsals are not defined. | X9 |
| Q&A taught before difficult questions | **Partly.** Accessible questions in W2 are appropriate. W3 asks probing questions before L20–L22. Difficult, hostile and out-of-scope questions come after L21 and L22, which is correct. | X8 |
| Simulated versus genuine questions | Correctly separated in rev9 (C16). Contradicted in learner-facing text by “simulated Q&A” and the loose use of “simulation”. | X4, X14 |
| Instructor observation and feedback in every workshop | Confirmed (C15) and applied in rev9. Contradicted by W1's peer-only route and by descriptions implying a single live session. No feedback workflow and no instructor capacity exist yet. | X7 (and rev9 §8, §9) |
| Model keynote and model Q&A | Absent | X10 |
| Website accuracy | Planned functions presented as existing; uploads described against the no-upload rule; moderation and price statements ahead of decisions | X13 |
| Final-examination consistency across curriculum, rubric and platform | Inconsistent (see the table in X3). The platform has no final-examination workflow. | X3, X4, X13 |

---

## 3. The five most important problems to resolve before course production begins

1. **X9 — complete-presentation practice, and keynote preparation after the dress rehearsal.** This is the core of the promised outcome. It must be decided before Modules 7, 11 and 12 are written, because it changes what L17, L27, L29 and W6 must contain.
2. **X7 — instructor observation and feedback in every workshop.** This is the core of the Academy's quality promise. W1 must be reconciled in its review, and the descriptions corrected, before W2–W6 are written to the same model.
3. **X3 and X4 — consistent final-examination requirements** (rubric structure, live expert Q&A, visual communication, responsible interpretation). Every later lesson and workshop rubric must align to the final rubric, so its structure (D-C1) should be approved before Modules 5–12 are written.
4. **X8 — Q&A preparation before W3.** This decides how W3 and L17 are written, and whether the schedule changes (Option B).
5. **X13 — accuracy of learner-facing website descriptions.** This does not block writing content, but it must be resolved before any learner sees the site. It contradicts confirmed privacy and assessment decisions.

**Quick governance actions, not ranked above because they are low effort:** X1 (approval register) and X2 (commit the approved documents). They should be done **first**, at the start of Phase 0, because they protect everything else.

---

## 4. Revised production sequence (proposal)

The aim is to make the decisions that change *what* is written before it is written, without holding back work that does not depend on them.

| Phase | Work | Blocked by | Can run in parallel with |
|---|---|---|---|
| **0 · Governance (immediate)** | Commit rev9, the roadmap and this review (X2). Create the approval register and confirm the historical approvals (X1). Optionally annotate the audit (X11). | Your authorisation only | — |
| **1 · Close open approvals** | Review L04–L06 (v3), L11–L12 (v4), W1 with its C15 reconciliation (X7), and the L03/L07 wording (X12) | Your review | Phase 1D |
| **1D · Structural decisions (in parallel with Phase 1)** | Decide **X9** (keynote preparation, full rehearsals, early topic), **X8** (Option A or B), **D-C1** (final rubric structure, X3), **X10** (model keynote and Q&A) and the **controlled vocabulary** (X14) | Your decisions | Phase 1 |
| **2 · W2 and Modules 5–6** | **W2** (approved blueprint, C19) and **L13–L16**, in parallel | W2: L11, L12 and W1 approved, plus authorisation to write W2 in full. L13–L16: Phase 1. **Neither is blocked by X8, X9 or X10.** | Phase 1D (if not finished); the website correction track |
| **3 · Module 7** | L17 (with the early keynote topic, if X9 is approved), L18, L19, **W3** (written to the X8 decision) | X8, X9 and D-C1 decided | Phase 4b |
| **4a · Module 8** | L20–L22, W4 | Phase 3 | Phase 4b |
| **4b · Modules 9–10** | L23–L26, W5 | Phase 2 | Phases 3 and 4a |
| **5 · Modules 11–12 and the final examination** | L27–L28 (with full keynote rehearsals, X9), W6, L29–L30, the **written model keynote and model Q&A** (X10), and the final-examination package | X9 decided; D-C1 approved (thresholds D-C2 and D-C6 may stay provisional) | — |
| **6 · Programme review** | Consistency review across all 36 items; a curriculum-summary update (X4, X5, X7, X14) if not already done | Phases 2–5 | — |

**Parallel tracks (each needs its own authorisation):**
- **Website correction (X13).** Independent of content production. Recommended before any learner or prospective learner sees the site.
- **Platform:** feedback workflow; workshop engine and W2 support, including the schedule change (X6); final-examination workflow.
- **External:** instructors (recruitment and calibration); video production, including the model keynote and Q&A video (X10); policies.

**Effect on timing.** None of the structural decisions (X8, X9, X10, D-C1) blocks Phase 2, so W2 and Modules 5–6 can be written as soon as Phase 1 approvals allow. The decisions must be made by the time Phase 3 starts.

---

## 5. Decisions requested in this review

| Issue | Decision |
|---|---|
| X1 | Create the approval register; confirm L01–L03 and L07–L10 as approved; correct `CONTENT_STANDARD.md` |
| X2 | Authorise a documentation-only commit of rev9, the roadmap and this review |
| X3 | Approve the final rubric structure and weights (D-C1); decide the timing of D-C2, D-C6 and publication (D-E1) |
| X4 | Approve replacing “simulated Q&A” with live expert Q&A wording in `curriculum.ts` and on `/methodology` |
| X5 | Approve the new W2 summary and format text |
| X6 | Approve the W2 schedule change at implementation (Week 4: 325 minutes) |
| X7 | Approve the W1 reconciliation approach and the wording updates for W1, W5, W6, the content standard and the website |
| X8 | Choose Option A (calibrated W3 plus an extended answering guide; no schedule change) or Option B (move L20 before W3) |
| X9 | Approve moving keynote preparation into L27 (or swapping L29 and W6), the full self-study keynote rehearsals in L27–L28, the early keynote topic in L17, and revisiting D-B3 |
| X10 | Approve a complete model keynote with model expert Q&A: written now, video later |
| X11 | Annotate the audit, or leave it unchanged |
| X12 | Confirm the L03/L07 Speaking Studio wording side by side |
| X13 | Approve the website correction approach (labels, removals, or keeping the pages unpublished) and the pricing display |
| X14 | Approve the controlled vocabulary |

No confirmed decision (C1–C19) is changed by this review. Option B of X8, and the schedule-swap alternative in X9, would change the schedule and the order across modules; they are presented only as options for your decision.

---

## 6. Files inspected

**Curriculum and content**
- `src/content/curriculum.ts`
- `src/content/lessons.ts`
- `src/content/lessons/l03.ts`
- `src/content/lessons/l07.ts`
- `src/content/workshops/w1.ts`
- `src/content/faq.ts`

**Learner-facing website**
- `src/app/(site)/page.tsx`
- `src/app/(site)/speaking-studio/page.tsx`
- `src/app/(site)/methodology/page.tsx`
- `src/app/(site)/instructors/page.tsx`
- `src/app/(site)/pricing/page.tsx`
- `src/app/(site)/ai-teachers/page.tsx`
- `src/app/(site)/curriculum/page.tsx`

**Documents**
- `docs/CONTENT_STANDARD.md`
- `docs/STAGE_3_REPORT.md`
- `docs/IMPLEMENTATION_PLAN.md` (searched only, for deployment information)
- `docs/product/INTERACTIVE_ROADMAP.md`
- `docs/curriculum/COURSE-PRODUCTION-ROADMAP.md`
- `docs/curriculum/PUBLIC-SPEAKING-IMPLEMENTATION-PLAN.md` (rev9 working copy)
- `docs/curriculum/PUBLIC-SPEAKING-CURRICULUM-AUDIT.md`
- `docs/curriculum/review-notes-L10-L12-v4.md`, `review-notes-L04-L06-v3.md`, `workshop-W1-review-notes.md`

**Repository state:** `git status`, `git log`.

**Changes made:** only this new file, `docs/curriculum/ROADMAP-ACADEMIC-REVIEW.md`, was created. No existing file was modified, and no commit was made.

*End of review.*
