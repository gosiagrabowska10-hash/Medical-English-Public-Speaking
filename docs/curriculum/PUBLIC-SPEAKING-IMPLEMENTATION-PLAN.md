# Public Speaking Implementation Plan — The Medical Speaking Academy

**Revision 9 · 28 November 2026 · planning document for the Academy Owner's review**

**Status of this document**
- **What the confirmed decisions authorise.** Decisions marked **Confirmed** were approved by the Academy Owner *for planning purposes only*. They do not authorise:
  - platform changes;
  - writing W2 in full;
  - changes to published assessment rules;
  - changes to approved lesson content.
- **Proposals.** Everything marked **Proposal** still requires the Owner's approval.
- **Implementation.** Nothing in this plan is implemented, apart from the five video-wording corrections recorded in §11, which were committed in `2b3f3c9`.
- **Basis.** This plan rests on `PUBLIC-SPEAKING-CURRICULUM-AUDIT.md` (commit `11f79d9`) and the source files listed in §0.

---

## 0. Sources verified for this plan

| Area | Source | Finding that shapes the plan |
|---|---|---|
| Curriculum and rubric | `src/content/curriculum.ts` | 12 modules, 30 lessons, 6 workshops. The current final rubric has eight criteria (§5.1). It is shown publicly on `/methodology`. |
| Schedule | `src/content/lessons.ts` | W2: Week 4, **120 minutes** in the current schedule (§2.5 explains the confirmed 150 minutes, which has not yet been applied). W3: Week 6. W4: Week 7. W6: 150 minutes. |
| Authored lessons | `src/content/lessons/l01.ts`–`l12.ts` | L10's assignment is “the starting point for Workshop II”. L11 asks how to shorten the opening and closing for a five-minute slot. L12 forbids slide uploads. |
| W1 | `src/content/workshops/w1.ts` | The reference method: repeated performance of the same material, first take measured, listener comprehension check, structured logs, three-level rubric, Workshop Completed separate from instructor-confirmed Competent. |
| Assignment storage | migration `…0002`, `assignment_submissions` | One row per learner and lesson. It has `status` (`submitted` / `needs_revision` / `approved`), `feedback`, `reviewed_by` and `reviewed_at`. A resubmission overwrites the body, so no history is kept. Lesson completion requires only that a submission exists. |
| Staff assessment | migration `…0005`, `record_workshop_assessment` | Workshops only. Requires MFA (aal2); no self-assessment. Reads the number of criteria and the competence rule from the workshop's content. Records levels, the result, one comment and a basis (`live_session` / `recording_shown_live`). |
| Workshop practice data | migration `…0004`, `workshop_progress` | `step_key` is restricted to **W1's eight step names**. The completion rule counts W1's three rounds. `practice-rounds.tsx` and `lesson-tabs.tsx` hard-code W1. W2 needs a migration and component changes before it can run. |
| Staff screens | `src/app/(app)/app/staff/assessments/*` | The workshop assessment list and form read the rubric from content, so they are reusable. There is no screen for lesson assignments. |
| Roles | `src/lib/auth.ts` | Assessor roles: `instructor`, `assessor`, `academic_director`, `academy_owner`. |

---

## 1. Decisions

### 1.1 Confirmed — first round (28 November 2026)

| # | Decision |
|---|---|
| C1 | Final examination: an 8–10-minute keynote-style scientific presentation followed by Q&A |
| C2 | Human instructor feedback on selected key lesson assignments and on every workshop |
| C3 | Q&A starts in W2; every presentation from W2 onwards is followed by audience questions (made precise in C11) |
| C4 | Visual communication and slide presentation are explicitly assessed in the final examination |
| C5 | Video-wording corrections in L01, L02, L03, L08 and L09 (completed; §11) |

### 1.2 Confirmed for planning — second round (review of rev2)

| # | Decision | Where applied |
|---|---|---|
| C6 | The facilitated W2 session lasts **150 minutes**; groups have **at most three learners**; **an instructor leads the session and observes every learner's performance**; peer feedback is welcome but never replaces instructor observation, feedback or assessment | §2.5 |
| C7 | The independent W2 route includes a **40-minute live instructor session** with a **full second performance**. Its assessment standard is equivalent to the facilitated route, and the route **discloses that the instructor also acts as the listener** in the comprehension check. | §2.5, §2.6 |
| C8 | W2 Competent rule: Competent in at least 6 of 8 criteria; criteria 2 (Core message and structure) and 6 (Time management) both Competent; no criterion at Beginning. **Only an instructor can confirm Competent.** Workshop Completed and Competent remain separate statuses. | §2.9, §2.11 |
| C9 | The programme-wide checkpoint structure: lessons **L03, L10, L11, L16, L17 and L29**, **every workshop** and the **final examination**. **L09 and L12 remain self-assessed**; their skills are observed in workshops. The workflow distinguishes instructor-reviewed from self-assessed assignments. | §3 |
| C10 | Proposed **feedback response target: within 5 working days of submission**. This is a service standard that requires sufficient instructor capacity; the Academy does not currently claim that capacity. | §3.5 |
| C11 | **Programme rule:** from W2 onwards, every substantive presentation task, including those inside lessons, is followed by **at least two** audience questions. Short pronunciation drills, phrase exercises and other short practice activities are excluded. How the rule is met in self-study is set out in C16. | §4.1 |
| C12 | **Final-examination Q&A:** up to 7 minutes; **at least three** questions; a fourth if time allows; at least one question outside the speaker's expertise or beyond the available data. The speaker must show appropriate handling of uncertainty and is never expected to guess. | §4.3, §5.7 |
| C13 | **Examination format:** live delivery is the standard. A recording shown live is an exception requiring an approved adjustment, not an equivalent routine option. | §5.7 |
| C14 | **Approval gates:** no new lesson or workshop becomes a prerequisite until its content and assessment process have been written and approved. W2 is not written in full until its blueprint and its prerequisite lessons are approved. | §6 |

### 1.2a Confirmed for planning — third round (review of rev3)

| # | Decision | Where applied |
|---|---|---|
| C15 | **Instructor feedback in every workshop, including W1** (resolves the former D-A6). Every learner receives direct instructor observation and individual, actionable instructor feedback in every workshop. In W1, an instructor observes **every learner's Round 3** and gives every learner individual feedback. Peer feedback remains valuable but cannot replace instructor feedback, and **a peer-only route does not satisfy this requirement**. Workshop Completed and Competent stay separate: instructor feedback does not mean the learner is Competent. Competent is still confirmed by an instructor against the approved criteria. W1's current peer-only facilitated route is **inconsistent** with C15 and must be reconciled during the W1 review and approval. W1's source file is not changed by this plan. Until a workflow exists, C15 is an **operational requirement**, not a platform feature. | §3.1, §3.9, §6 |
| C16 | **Simulated questions in self-study** (resolves the former D-D4). After every substantive presentation task completed independently in self-study, the learner answers **at least two simulated audience questions** drawn from the stage-specific question deck. The questions are labelled as **self-practice, not a real audience interaction**. The learner records or otherwise submits the answers and completes a self-assessment. The task prepares for real questions in workshops and the final examination. **Simulated questions do not satisfy the requirement for live audience interaction and do not replace workshop Q&A practice.** Workshops and the final examination use **genuine questions asked by another person**, with instructor observation and feedback. Minimums are unchanged: at least two (C11) and at least three in the final examination (C12). | §4.1, §4.2 |

### 1.2b Confirmed for planning — fourth round (review of rev6)

| # | Decision | Where applied |
|---|---|---|
| C17 | **Academy practice talk kept as a fallback** (resolves the former D-A7). The fictional practice talk is available only to learners who cannot safely or appropriately use their own research, a clinical or educational topic, or a literature-based presentation. It is **clearly labelled as a fictional practice scenario** and is never presented as real research, real patient data or real clinical evidence. | §2.3, §2.10, §2.14 |
| C18 | **No additional slide safeguard** (resolves the former D-A8). C8 already says that no criterion may be at Beginning, so criterion 5 cannot be at Beginning either. Criterion 5 is **not** added as a third mandatory Competent criterion, and C8 is unchanged. | §2.9 |

### 1.2c Confirmed — W2 blueprint approval (review of rev7)

| # | Decision | Where applied |
|---|---|---|
| C19 | **The W2 blueprint (§2, as in Revision 7) is approved as the W2 instructional planning blueprint, for planning purposes only** (resolves the former D-A4). The approval covers C17, C18, the listener comprehension check before the questions, explicit instructor feedback after both performances, the separate next action after the final feedback, the 150-minute facilitated route and the 40-minute independent live session. **It does not authorise** writing W2 in full; changing lesson or workshop source files; implementing the feedback workflow or the workshop engine; changing the W2 schedule from 120 to 150 minutes; changing the published rubric or assessment rules; or any platform change or commit. **Still requires separate approval:** L06; L11 and L12 (v4); W1, including the reconciliation of its peer-only route with C15. | §2, §6, §7, §10 |

### 1.3 Working proposals that are *not* approved

- **Final rubric:** the ten criteria and weights (§5.2) are a working proposal.
- **Final pass standard:** the proposed 65% threshold, the mandatory criteria and the automatic fail for a confidentiality breach (§5.5) are all proposals.
- **Timing bands** for the final examination (§5.6).
- **Distinction grade** (§5.5) and **moderation model** (§5.8).
- **Gating:** L29 and W6 gating the final examination (§3.3); subject to C14.
- **Learner-facing status wording** (§3.4).
- **W3 question format** (§4.2) and every content item not yet written.
- **Publication** of the revised rubric (`curriculum.ts`, `/methodology`).

All open decisions are listed in §10.

---

## 2. W2 Structure Clinic — instructional blueprint

**Status:** **approved as the W2 instructional planning blueprint, for planning purposes only (C19, review of rev7).** W2 is **not** to be written in full until that is separately authorised and the prerequisite content (L11 and L12, v4) is approved (C14, §6). W1 and L06, on which parts of W2 depend, also await approval.

### 2.1 Purpose and position

- **Slot:** Module 4 (Presentation Architecture), Week 4, after L10–L12.
- **Role:** W2 is the first workshop in which a learner delivers a **complete** scientific presentation. W1 assessed delivery of a 2–3-minute extract. W2 assesses a whole 5-minute talk as a presentation: structure, message, slides, time and answers to questions, with W1's delivery skills carried over.
- **Kept from W1:**
  - the same talk is delivered more than once;
  - the first take is measured;
  - listener comprehension check;
  - structured logs;
  - three rubric levels;
  - Workshop Completed separate from instructor-confirmed Competent;
  - recordings stay on the learner's device;
  - accessibility adjustments.
- **Changed from W1:**
  - the unit is a complete talk;
  - there are no practice stations; the practice is the build, the structure clinic and the revision;
  - pressure comes from the time limit and the questions, not from pressure cards;
  - **an instructor is present for every assessed performance in both routes** (C6, C7).

### 2.2 Learning outcomes (proposal)

By the end of W2 the learner can:

1. build a 5-minute scientific presentation around one core message, with two or three supporting points each linked to its evidence;
2. deliver it within 4:30–5:30, with an opening (relevance, gap, message, route), signposted transitions and a planned conclusion;
3. present 4–7 slides live by speaking from them (look, pause, conclude), not reading them;
4. make the core message and the key number understood by a listener after one hearing;
5. answer two audience questions clearly, briefly and honestly, and return to the message;
6. use feedback to improve a second complete delivery of the same talk.

### 2.3 Prerequisites and inputs

- **Lessons:** L10 (approved), L11 and L12 (both **awaiting your final approval, v4**). Their outputs feed W2: the message map, the opening and closing, and the slide work.
- **W1 skills** are carried over (criterion 8). W1 is **awaiting approval**.
- **Eligible presentation topics.** The learner does not need original research results. They choose **one** of:
  1. a presentation of **their own research**;
  2. a **clinical or educational presentation** based on appropriate evidence;
  3. a **literature-based scientific presentation**.

  **Common standard for all three formats:**
  - the same five-minute presentation structure (§2.4) and the same rubric and Competent rule (§2.9);
  - evidence that is accurate and appropriately qualified, following the accuracy rules of L06: associations stated as associations, relative measures stated as relative, and at least one limitation;
  - sources named on the slides where the evidence is not the learner's own;
  - **no identifiable patient information** and **no unsupported clinical claims**.
- **Academy practice talk (Confirmed C17).** A fictional talk with slide descriptions, written to the same accuracy rules. It is a fallback only, for learners who cannot safely or appropriately use any of the three formats. It is **clearly labelled as a fictional practice scenario** on every slide description and in the Workbook, and it is never presented as real research, real patient data or real clinical evidence. It is assessed to the same standard. L06 is **awaiting approval**.
- **Recording** happens on the learner's own device and is never uploaded.

### 2.4 The 5-minute presentation structure

| Part | Target time | Jobs (source lesson) |
|---|---|---|
| Opening | 0:00–0:50 | Relevance, gap, core message, route; no apology; planned first sentence (L01, L02, L11) |
| Supporting point 1 | ≈ 1:00 | Assertion headline; evidence; one protected number (L07, L10, L12) |
| Transition | 5–10 s | Signpost (L06, L11) |
| Supporting point 2 (and 3 if needed) | ≈ 1:00 each | Same pattern; at most three points (L10) |
| Interpretation and limitation | ≈ 0:30 | What the evidence means, stated as strongly as it allows; one limitation (L03, L06) |
| Conclusion | 0:30–0:40 | Concluding signal; message in the same words; take-home or call to action; planned final sentence; not “Any questions?” (L11) |
| **Talk total** | **target 4:30–5:30; stopped at 6:00** | |
| Listener comprehension check | 1–2 min, immediately after the talk and **before** the questions | §2.6 |
| Two audience questions | each answer ≤ 60 s (about 3 min including asking) | §2.7 |

Slides: 4–7 in total, assertion–evidence, readable from the back row, no identifiable patient information.

### 2.5 Structure, timing and routes

**Performance sequence (both routes, both performances)**

1. **Complete presentation** (target 4:30–5:30; stopped at 6:00).
2. **Listener comprehension check** (§2.6), completed independently and without coaching, **before any question is asked**.
3. **Two audience questions** (§2.7).
4. **Instructor feedback** (§2.8). After Performance 1 it sets up the revision. After Performance 2 it is the **final instructor feedback**, followed by a separate **next action**.

**Pre-work (both routes; completed independently before the session; about 90–120 minutes)**

| Step | Learner does | Output |
|---|---|---|
| P1 Readiness Check | Five questions on L10–L12 (pass: at least 4 of 5, as in W1) | Passed check |
| P2 Storyboard | Message, points, evidence per point, transitions, limitation, close, slide headline per part | Storyboard (typed into the platform) |
| P3 Slides | Build 4–7 slides on their own device; run the L12 readability and confidentiality checklist | Checklist (slides stay on the device) |
| P4 Timed rehearsals | Rehearse aloud twice with a timer; record one on their own device | Rehearsal log: total time, time per part, one change |
| P5 Anticipated questions | Three expected questions, each with an answer of 60 seconds or less | Question sheet |

**Facilitated route (Confirmed C6): led by an instructor; at most three learners; 150 minutes**

The instructor leads the session and observes every performance. Peers act as timekeeper, questioner and listeners. Peer feedback is part of the learning, but **it never replaces instructor observation, instructor feedback or instructor assessment**.

| Time | Step | What happens | Minutes |
|---|---|---|---|
| 0:00–0:10 | Briefing | Rubric, roles, privacy for slides shown live, the question rule, the answering guide (§2.7) | 10 |
| 0:10–0:25 | Structure clinic | Each learner shows their storyboard (5 min each). A peer editor and an outside-specialty listener check it with role cards; the instructor adds one point; one change per learner. | 15 |
| 0:25–1:20 | Performance 1 | Per learner (18 min): set-up and screen share 1 · talk up to 6 · **listener check 2** · two questions 3 · feedback 6 | 55 (3 × 18 + 1) |
| 1:20–1:30 | Revision | Each learner makes the two changes chosen in feedback (one structural; one delivery, slide or answer). The message and content stay the same. | 10 |
| 1:30–2:15 | Performance 2 — full talk | Per learner (15 min): set-up 1 · the complete talk again, up to 6 · **listener check 1** · two **new** questions 3 · **final instructor feedback 3** (§2.8) · **next action 1** | 45 (3 × 15) |
| 2:15–2:25 | Debrief | Each learner names the change that made the biggest difference; the Final Task is explained | 10 |
| 2:25–2:30 | Buffer | Overruns, technical changes | 5 |
| | | **Total** | **150** |

**Notes on the facilitated route:**
- **Smaller groups.** With two learners the same agenda ends earlier; one learner takes the independent route.
- **Platform record.** The instructor writes it after the session (§2.8), about 10 minutes per learner, counted in §3.5.
- **Schedule change not yet applied.** The current schedule (`lessons.ts`) still shows 120 minutes. Changing it to 150 is an implementation step that has not been authorised or made.

**Independent route (Confirmed C7): a 40-minute live instructor session**

1. **Pre-work completed before the live session (required).** Before the session the learner must have completed and submitted all of the following:
   - the Readiness Check (P1);
   - the storyboard (P2);
   - the slides, with the readability and confidentiality checklist (P3);
   - **two timed rehearsals** with the rehearsal log (P4);
   - the anticipated-questions sheet (P5).

   The live session is for performance, observation, comprehension checks, questions, feedback and revision. It is **not** for building the presentation from scratch. *Approved with the blueprint (C19):* the instructor checks before the session that the pre-work has been submitted, and if it has not, the session is rescheduled.
2. **Structure review in place of the peer clinic.** The learner's L10 and L11 checkpoint feedback (§3.3) takes the place of the peer clinic. It must have been given before the live session. This depends on the feedback workflow (§8.1); until that exists, an interim manual process is needed (decision **D-A5**, §10).
3. **Self-practice performance** (preparation, not assessed): the full talk recorded on the learner's own device, two **simulated** questions drawn from the W2 deck (self-practice, not audience interaction; C16), and the self-assessment and log. The genuine questions come in the live session.
4. **Live session by video call, 40 minutes:**

| Segment | Minutes |
|---|---|
| Set-up and screen share | 2 |
| Performance 1: complete talk (stopped at 6:00) | up to 6 |
| Listener check: the instructor, acting as listener, completes the five-item form **before asking any question** | 2 |
| Two questions, one of each type | 3 |
| Feedback | 7 |
| Revision pause | 3 |
| **Performance 2: the complete talk again** (not selected sections) | up to 6 |
| Listener check (five-item form), **before the questions** | 2 |
| Two new questions | 3 |
| **Final instructor feedback** (§2.8): comparison of Performances 1 and 2, what improved, what still needs work, assessment outcome against the W2 rubric, whether Competent has been achieved | 4 |
| **Next action**: one specific action for W3, stated separately | 1 |
| Buffer | 1 |
| **Total** | **40** |

5. Final Task.

**Equivalence of the two routes (Confirmed C7)**

| Element | Facilitated | Independent | Equivalent? |
|---|---|---|---|
| Who observes and assesses | Instructor, live | Instructor, live (video) | Yes |
| Talk | Complete 5-minute talk with slides shown live | Same | Yes |
| Time target and stop | 4:30–5:30; stopped at 6:00 | Same | Yes |
| Second performance | Complete talk | Complete talk | Yes |
| Questions | Two per performance (one understanding, one relevance) | Same, asked by the instructor | Yes |
| Listener check | Five-item form completed by two peer listeners | Same form, completed by the **instructor acting as listener** | **Same instrument, different listener perspective (disclosed).** An instructor is an expert listener and may understand more than a peer. The instructor is asked to score as an outside-specialty listener would. The learner is told this before the session. |
| Structure review | Peer clinic plus one instructor point | L10 and L11 checkpoint feedback | Same purpose, different source |
| Rubric, Competent rule, completion rule | §2.9, §2.11 | Same | Yes |
| Basis recorded | `live_session` | `live_session` | Yes |

Self-recorded practice never counts towards Competent in either route.

### 2.6 Listener comprehension check

**Timing: immediately after the presentation and before the two questions**, in both routes and both performances (sequence in §2.5). Each listener works independently, without coaching and without conferring, and writes down:

1. the core message in one sentence;
2. the supporting points remembered (up to three);
3. the key number and what it refers to;
4. what the speaker asked the audience to think or do;
5. one moment where they lost the thread (or “none”).

The form is completed **before any question is asked**, so the answers reflect the presentation alone, not the Q&A. The speaker then compares them with their storyboard and logs a score of 0–4 for items 1–4 (meaning, not exact words) and the note for item 5. The results are read aloud during feedback (§2.8).

- **Facilitated route:** both peers listen (the timekeeper and the questioner). Their forms are learning evidence; the instructor's assessment is made independently.
- **Independent route:** the instructor is the listener (disclosed; §2.5).

### 2.7 The two audience questions (W2 level)

- **Q1 — Understanding:** a clarification or explanation question (“Could you explain what you mean by…?”, “How did you measure…?”).
- **Q2 — Relevance:** an application or “so what?” question (“What would this change in practice?”, “Would this apply in a smaller hospital?”).
- **Source:** the W2 question deck, sorted by type. The questioner chooses one card of each type and adapts it to the talk. Hostile or trick questions are excluded at this level.
- **The learner must:** listen fully; clarify if needed; answer the question asked, in 60 seconds or less; say honestly if they do not know; and link back to the message where natural.
- **Answering guide** (W2 Briefing content, not a new lesson): W2 assesses answers before L20 teaches the full framework in Week 7, so the Briefing includes a one-page guide:
  1. listen to the end;
  2. clarify if unsure (L01 phrases);
  3. answer first, in one or two sentences;
  4. give one reason or piece of evidence;
  5. stop;
  6. link back to the message where natural.

### 2.8 Feedback process

**After Performance 1** (about 6 minutes):

| Item | Content | Given by |
|---|---|---|
| 1 | One specific strength, tied to a moment in the talk | Peers (facilitated route) or instructor (independent route) |
| 2 | Two priorities: one on **structure** (message, points, transitions, conclusion, time) and one on **delivery, slides or answers** | Instructor |
| 3 | One next action for Performance 2 | Instructor |
| 4 | Listener-check result, recorded before the questions, read aloud (“I wrote your message as…”) | Listeners (the instructor in the independent route) |

**After Performance 2 — final instructor feedback** (3 minutes in the facilitated route, 4 in the independent route; both routes). The instructor explicitly:
1. **compares** Performance 1 with Performance 2;
2. says **what improved** and **what still needs work**;
3. **confirms the assessment outcome against the W2 rubric**, where appropriate;
4. **states whether Competent has been achieved**, or what is still needed for it.

**Next action** (1 minute, given separately after the final feedback): **one specific action** for the next performance (W3).

The final feedback and the next action are spoken in the session and recorded afterwards in the instructor's platform record (below). A statement that Competent has been achieved is confirmed formally when the instructor records the assessment.

**Instructor record in the platform**, for the learner to keep:

- rubric levels, with one observation per criterion;
- two strengths;
- two priorities;
- **one action before the next performance (W3)**;
- the performance on which Competent was decided (1 or 2);
- the basis (`live_session`).

Every W2 learner receives this record, in either route (C2, C6, C7).

### 2.9 Performance rubric

Three levels, as in W1. The **descriptors are a proposal**; the **Competent rule is confirmed (C8)**.

| # | Criterion | Competent (observable) | Developing | Beginning |
|---|---|---|---|---|
| 1 | Opening | Within about 50 seconds: relevance, gap, core message, route; planned first sentence; no apology or administration | Two or three jobs done, or the opening takes longer than about 75 seconds | No message in the opening, or it starts with apology or administration |
| 2 | **Core message and structure** (must be Competent) | The listener reports the core message correctly; 2–3 supporting points, each linked to evidence; nothing irrelevant | The message is reported partly correctly, or one point is not linked to it | The listener cannot report the message, or the talk is a list of findings |
| 3 | Transitions and signposting | Every move between parts is signposted | Some transitions are signposted | No signposting; the listener loses the thread |
| 4 | Conclusion | Concluding signal; message restated in the same words; specific take-home; planned final sentence | Message restated but the take-home is vague, or the talk fades out | No conclusion, or it ends on “Any questions?” / “That's all” |
| 5 | Slides and visual support | Assertion headlines; data readable in seconds; look–pause–conclude; no reading | Mostly supportive; one slide overcrowded or read aloud | Slides read aloud as text, or the speaker faces the screen |
| 6 | **Time management** (must be Competent) | Talk ends between **4:30 and 5:30** | Talk ends between **4:00 and 4:29**, or between **5:31 and 6:00** with the conclusion completed | Talk ends **under 4:00**, or is **stopped at 6:00 before the conclusion is completed** |
| 7 | Answering questions | Both questions understood (clarified if needed); direct answers within about 60 s; honest; linked back | One answer unclear, too long or off the question | Answers do not address the questions |
| 8 | Delivery and presence (carried over from W1) | Audible; key result framed by pauses; eye contact with the audience or lens; stillness on the key message | Mostly supportive, with lapses | Delivery obscures the talk |

**How criterion 6 is measured.** Duration runs from the first word to the end of the final sentence. The three bands do not overlap: every possible duration falls into exactly one of them. The general stop at 6:00 applies. Speeding up to fit the time is not part of criterion 6. It is raised in feedback, and where it obscures the talk it is reflected in criterion 8. (Changed in rev6: the earlier Developing descriptor also included “speeds up at the end”, which overlapped the time bands.)

**Competent rule (Confirmed C8):** Competent in at least 6 of the 8 criteria; criteria 2 and 6 both Competent; no criterion at Beginning; **confirmed only by an instructor**.

**Criterion 5 (Confirmed C18).** No additional slide safeguard is added. Under C8's “no criterion at Beginning”, criterion 5 (Slides and visual support) cannot be at Beginning for a Competent result. Criterion 5 is not a mandatory Competent criterion; the mandatory criteria remain 2 and 6.

**W1 assessment principles apply:**
- accent is never penalised;
- pace is diagnostic, not a target;
- fillers are judged in context;
- natural delivery is preferred to visible technique.

### 2.10 Privacy and slides shown live

- **Showing slides:** slides are shown on a room projector or by screen sharing; this is not an upload. Neither the Academy, nor the instructor, nor peers copy, photograph or keep them.
- **Confidential content:** learners remove identifiable patient information and unpublished confidential data, or use the practice talk (a fictional practice scenario; C17).
- **Recordings:** learners record only themselves, and recordings stay on their device.
- **Video tool:** the video-conferencing tool and its data-processing terms are an external dependency (§9).

### 2.11 Statuses and completion

- **Workshop Completed:**
  - Readiness Check passed;
  - storyboard, rehearsal log and question sheet submitted;
  - Performance 1 and Performance 2 logged, each with its listener-check result and two answered questions;
  - Final Task submitted.
- **Competent (Confirmed C8):** an instructor observed the learner **live** and confirmed the rule in §2.9, on Performance 1 or Performance 2, recording which. Self-assessment and peer feedback never set Competent.
- **Recordings:** a recording shown live is not used in W2, because the questions and the live slide presentation are part of the assessment. Where a reasonable adjustment is needed, the Academic Director agrees an equivalent arrangement, as in W1, and the questions stay live.
- **The two statuses stay separate.** Not yet Competent does not remove Workshop Completed.
- **If Competent is not reached:** the learner books another observed performance. The instructor's next action says what must change. This depends on instructor availability (§9). Whether Not yet Competent blocks any later step is part of D-B3; this plan proposes that it does not.
- **Final Task** (250–400 words):
  - differences between Performances 1 and 2, with listener-check evidence;
  - how the two questions were answered, and what the learner would say now;
  - two strengths and two priorities;
  - the plan for the 10-minute talk in W3, which is **not yet written**.

### 2.12 Learner instructions (outline of what will be written)

| Tab | Contents |
|---|---|
| Briefing | Purpose, the 5-minute structure, rubric and statuses, question rule and answering guide, privacy, adjustments, and the listener disclosure for the independent route |
| Pre-work | P1–P5 with templates; the three eligible presentation formats (§2.3); a reminder that all pre-work must be completed before the session, in both routes |
| Performance | The sequence for each performance: talk → listener check → two questions → feedback. Timer with part markers, listener-check form (completed before the questions), question draw (for independent self-practice), self-assessment on the eight criteria, performance logs. |
| Workshop Pack | Materials listed in §2.14 |
| Final Task | The task in §2.11 |

### 2.13 Facilitator (instructor) instructions (outline)

- **Before the session:**
  - set-up (projector or screen share, timer, printed role cards and question deck);
  - check that each learner's pre-work is complete (both routes);
  - check that each learner's topic is one of the three eligible formats and contains no identifiable patient information or unsupported clinical claims.
- **During the session:**
  - run the agenda in §2.5, with timing cues;
  - stop every talk at 6:00;
  - run the listener check **immediately after the talk and before any question**, independently and without coaching;
  - then choose and ask two questions suited to each talk;
  - apply the feedback protocol (§2.8);
  - use the observer sheet (eight criteria, time-stamped observations).
- **Common difficulties:**
  - talks that are too long;
  - evidence that is overstated or not appropriately qualified;
  - topics presented in place of messages;
  - slides read aloud;
  - answers that drift.
- **Assessment:**
  - confirm Competent and write the platform record;
  - keep a clear line between peer feedback and instructor assessment.

### 2.14 Required materials (none written yet)

| Material | Status |
|---|---|
| W2 Participant Workbook: storyboard, timing map, slide checklist, rehearsal log, anticipated-questions sheet, listener-check card, Q&A log, revision plan | To be written |
| W2 Assessment Rubric (descriptors and examples) | To be written (draft in §2.9) |
| W2 Question Deck: understanding and relevance cards, with guidance for questioners | To be written |
| W2 Role Cards: peer editor, outside-specialty listener, timekeeper, questioner | To be written |
| W2 Facilitator Guide with observer sheet | To be written |
| Academy practice talk: labelled as a fictional practice scenario, follows the L06 accuracy rules, never presented as real research, data or evidence (C17) | To be written |
| Model performance video: a complete 5-minute talk with two questions | **Planned, not produced** |
| Briefing video | **Planned, not produced** |

---

## 3. Instructor-feedback checkpoints and feedback model

### 3.1 Confirmed checkpoint structure (C9)

| Module | Item | Checkpoint type | Content status | Takes effect |
|---|---|---|---|---|
| 1 | **L03** Development plan | Lesson review | Written, approved | When the feedback workflow exists (§8.1) |
| 3 | **W1** | Workshop assessment and instructor feedback for **every** learner (C15) | Written, **awaiting approval**. Its peer-only facilitated route must be reconciled with C15 during the W1 review (§3.9). | Operational requirement now; content after the W1 review and approval |
| 4 | **L10** Message map | Lesson review | Written, approved | When the feedback workflow exists |
| 4 | **L11** Opening and closing | Lesson review | Written, **awaiting final approval (v4)** | After approval and the feedback workflow |
| 4 | **W2** | Workshop assessment | **Blueprint approved for planning (C19); not written** | After W2 is written and approved, and the engine is generalised (§8.2) |
| 6 | **L16** | Lesson review | **Not written** | After L16 is written and approved |
| 7 | **L17** | Lesson review | **Not written** | After L17 is written and approved |
| 7 | **W3** | Workshop assessment | **Not written** | After W3 is written and approved |
| 8 | **W4** | Workshop assessment | **Not written** | After W4 is written and approved |
| 9 | **W5** | Workshop assessment | **Not written** | After W5 is written and approved |
| 11 | **W6** | Workshop assessment | **Not written** | After W6 is written and approved |
| 12 | **L29** | Lesson review | **Not written** | After L29 is written and approved |
| 12 | **Final examination** | Final assessment | **Proposal** (§5) | After the rubric and the examination workflow are approved and built |

Self-assessed (C9): every other lesson assignment, including **L09** and **L12**, whose skills are observed in W1 (presence) and W2 (slides).

### 3.2 Why these checkpoints

An assignment is a checkpoint when at least two of the following hold:

- (a) its output is reused in a later performance;
- (b) its typical errors are hard to self-detect;
- (c) it calibrates development early;
- (d) it protects scientific accuracy.

| Checkpoint | Criteria met | Notes |
|---|---|---|
| L03 | (b), (c) | Calibrates development early |
| L10 | (a), (b), (d) | Feeds W2; the claim must match the evidence |
| L11 | (a), (b), (d) | Feeds W2 |
| L16 | (b), (d) | Data, risk and uncertainty |
| L17 | (a), (b) | Feeds W3 |
| L29 | (a), (d) | Keynote plan before the examination |

L09 and L12 meet fewer of the criteria and are observed directly in W1 and W2.

### 3.3 Gating (proposal, subject to C14)

- **Proposal:** only two items would gate the final examination. L29 would need to be approved, and the W6 review completed, before a learner can book the examination. No other review blocks progression, so instructor capacity cannot stall learners.
- **Not in effect:** this gate does not apply until L29, W6 and the examination process have been written and approved (C14).
- **Today:** no review blocks progression, because the feedback workflow does not exist.

### 3.4 Statuses shown to the learner (wording is a proposal; D-B4)

| Item type | Statuses | Database value (existing) |
|---|---|---|
| Self-assessed assignment | **Submitted — self-assessed** | `submitted` |
| Lesson checkpoint | **Awaiting instructor review** → **Reviewed** or **Needs revision** → resubmit → **Reviewed**. For L29: **Approved for examination** instead of Reviewed. | `submitted` → `approved` / `needs_revision` |
| Workshop | **Workshop Completed** (activities); separately **Competent** or **Not yet Competent — next action** (instructor only) | Existing workshop progress and assessment records |
| Final examination | **Booked** → **Assessed** → (where required) **Awaiting moderation** → **Passed** / **Not yet passed — resit plan**; **Passed with distinction** only if adopted (D-C3) | Not implemented |

### 3.5 Feedback format, response target and workload

**Feedback format.** Every instructor review uses the same structure:

- strengths (one or two, each tied to the work);
- priorities (up to two, each naming what to change and why);
- **one next action before the next performance**;
- for workshops, rubric levels with one observation per criterion;
- for *Needs revision*, the resubmission requirements.

Feedback is judged on the work and never on accent. A short instructor guide with examples will set the standard.

**Response target (C10).** Feedback is proposed within **5 working days of submission**. This is a **service standard that requires sufficient instructor capacity**. The Academy does not currently claim that capacity, and the target is not promised to learners until capacity is in place.

**Workload estimate per learner** (planning estimate, not a statement of available capacity):

| Item | Activity | Minutes |
|---|---|---|
| 6 lesson checkpoints | 10–15 min each, plus about 30% resubmissions at 5–10 min | 75–110 |
| W1 | Observe every learner's Round 3 (about 5) + individual feedback (5) + record (10), per C15 | 20 |
| W2 | Facilitated: one-third of the 150-minute session (50) + record (10). Independent: 40-minute session + record (10). | 50–60 |
| W3 | 10-minute talk with Q&A (15) + feedback (15) | 30 |
| W4 | Q&A round (10–15) + feedback (10) | 20–25 |
| W5 | Interview (10) + feedback (10) | 20 |
| W6 | Individual feedback (10), plus a share of the 150-minute group session | 10 + share |
| Final examination | Talk up to 10:30 + Q&A up to 7 + scoring and feedback (15–20) + moderation share | 35–45 |
| **Total** | | **about 260–320 minutes (4.3–5.3 hours)**, plus the W6 group-session share |

That is about 52–64 instructor hours for a cohort of 12. Smaller W2 groups raise the per-learner figure.

### 3.6 Instructor workflow

1. **Queue.** A review queue lists checkpoint submissions and workshop assessments, oldest first, with the days waiting against the 5-day target.
2. **Review.** The review screen shows the brief, the criteria and the learner's earlier feedback on related items (for example L10 when reviewing L11).
3. **Record.** The instructor writes structured feedback and sets a status. Workshop assessments also record rubric levels and the basis.
4. **History.** Every review is a new, permanent record, and earlier versions remain visible.
5. **Notify.** The learner is notified (§3.8).

### 3.7 Learner workflow

1. **Before submitting,** the learner sees whether the assignment is **reviewed by an instructor** or **self-assessed**.
2. **Lesson completion is not blocked:** a checkpoint lesson can be completed after submission. Its status shows *Awaiting instructor review*.
3. **My feedback page:** all instructor feedback, newest first, with the latest **next action** at the top.
4. **Needs revision:** the learner edits and resubmits, and earlier versions and feedback stay visible.
5. **Before each workshop,** the Briefing shows the learner's open next actions.

### 3.8 Notifications

- **In the platform:** a dashboard indicator. This needs no external service.
- **By email:** a short message (“You have new feedback”, without the feedback itself). This needs a production email provider (§9).

### 3.9 W1 and the instructor-feedback requirement (C15)

| Aspect | W1 as currently written (unchanged) | Required by C15 |
|---|---|---|
| Facilitated route | Peer-only groups of three, rotating speaker, timekeeper and listener; no instructor required | An instructor observes every learner's Round 3. A peer-only session does not count. |
| Feedback | Peer feedback protocol and self-assessment; an instructor comment appears only when Competent is assessed | Individual, actionable instructor feedback for every learner, whether or not they are Competent |
| Workshop Completed | Reached through activities and the Final Task, without any instructor contact | Stays separate from Competent. Under C15, every learner also receives instructor feedback. Whether Workshop Completed should require that feedback is part of the W1 reconciliation. |
| Competent | Confirmed by an instructor using the rubric | Unchanged: confirmed by an instructor against the approved criteria |

**What this means now:**
- W1's source file is not changed by this plan.
- The inconsistency is to be resolved in W1's text during the W1 review and approval.
- That reconciliation should also settle whether W1's existing assessment basis “recording shown live” counts as observation for C15.
- Until the feedback workflow (§8.1) exists, instructor observation and feedback for every W1 learner is an **operational requirement**, delivered by instructors and recorded with the existing workshop assessment record where possible. That record holds levels and one comment and was built for the Competent decision. It is not a dedicated feedback workflow, and it does not yet require every learner to be observed.

---

## 4. Progressive Q&A training plan

### 4.1 The two minimums (Confirmed C11, C12)

| Context | Minimum number of questions | Rule |
|---|---|---|
| **Programme practice from W2 onwards — workshops** | **At least two genuine questions** | Every substantive presentation in a workshop is followed by at least two questions **asked by another person**, with instructor observation and feedback (C11, C15). |
| **Programme practice from W2 onwards — self-study** | **At least two simulated questions** | Every substantive presentation task completed independently is followed by at least two **simulated audience questions from the stage-specific deck**, labelled as self-practice. The answers are recorded or submitted and self-assessed (C16). This **does not count as live audience interaction** and does not replace workshop Q&A. |
| **Final examination** | **At least three genuine questions** (a fourth if time allows) | Up to 7 minutes. At least one question outside the speaker's expertise or beyond the available data. The speaker must handle uncertainty appropriately and is never expected to guess (C12). |

Short pronunciation drills, phrase exercises and other short practice activities are excluded throughout.

**How the practice rule applies:**
- **Workshops:** W2, W3, W4 and W6 (W5 is interview-based: §4.2).
- **Lesson presentation tasks written after W2:** for example, the 5-minute oral in L18, rehearsals in L17 and L27, and the keynote run-through in L29. The learner ends the recorded presentation by answering at least two **simulated** questions drawn from that stage's question deck. They record or submit the answers and complete a self-assessment (C16). The task is labelled as self-practice. It prepares for the genuine questions in the next workshop and in the final examination, and it does not replace them.
- **Which tasks count:** whether a lesson task is a “substantive presentation task” is decided when that lesson is written and approved. Each lesson will state it explicitly.

### 4.2 Stages

| Stage | Slot | Content status | What the learner does | Questions | What is assessed | Difficulty increase |
|---|---|---|---|---|---|---|
| 0 | L01, W1 | L01 approved; W1 awaiting approval | Clarify a fast question; optional W1 stretch cards S1, S2 | Clarification; optional methodological challenge | W1 criterion 6 (composure) | Baseline |
| 1 | **W2** (Week 4) | Blueprint | Answer two questions after each of the two performances (≤ 60 s each); prepare three anticipated questions | **Accessible:** one understanding, one relevance; friendly questioner; chosen cards | W2 criterion 7; instructor-observed | First questions from another person |
| 2 | **L17–L18** (Week 6) | **Not written** | Build a question map (methods, results, limitations, relevance) and backup slides; answer at least two **simulated** deck questions after each recorded presentation task (C16) | **Simulated** deck questions (self-practice, not audience interaction); self-assessed | L17 checkpoint (includes the question map) | From three anticipated questions to a systematic map |
| 3 | **W3** (Week 6) | **Not written** | After the 10-minute talk, a moderated round: at least two role-card questions (chair, reviewer, sceptical peer), plus one follow-up (proposal, D-D2) | **Methods, results, limitations, clinical relevance**; probing; one question at the edge of the data, introducing “I don't know — here is what we do know” | W3 rubric Q&A criterion | Content on weak points; follow-up; chair controls time |
| 4 | **L20** (Week 7) | **Not written** | The framework *listen – clarify – answer – bridge*; recorded 60-second answers; buying thinking time in English | **Simulated** deck questions, all types, one at a time (self-practice) | Quiz; self-assessed recordings | Explicit method after first experience |
| 5 | **L21** (Week 7) | **Not written** | **Diplomatic disagreement:** acknowledge the valid part, hold the position with evidence, de-escalate | **Simulated** deck prompts (self-practice): critical, hostile, loaded, multi-part, statements posing as questions. **Genuine** questions only if facilitated. | Self-assessed recordings (peer feedback if facilitated) | Emotional pressure |
| 6 | **L22** (Week 7) | **Not written** | **Uncertainty and the limits of expertise:** say what is known and not known, who would know, offer to follow up; **never guess** | **Simulated** deck questions (self-practice): out-of-scope (another specialty, policy, cost); speculative; beyond the data | L22 assignment (self-assessed) | The hardest content type, explicitly named |
| 7 | **W4** (Week 7) | **Not written** | Rapid-fire round after a short summary of their talk: at least six questions in about 10 minutes, cards drawn at random, escalating | Clarification → methodological → critical → hostile → out-of-scope → disagreement with a senior expert. At least one each of: **outside expertise**, **diplomatic disagreement**, **uncertainty**. | W4 rubric; instructor feedback per answer type | Random order; escalating stance; no card-specific preparation |
| 8 | **W5** (Week 8) | **Not written** | Interview questioning with bridging to key messages; a prepared statement, if given, is followed by at least two questions | Journalistic: simplifying, provocative, “yes or no?” | W5 rubric (bridging) | A different format |
| 9 | **W6** (Week 9) | **Not written** | Dress rehearsal of the keynote, then **at least two** questions (normally three, in the style of the final) | Expert, mixed | W6 feedback on the Q&A criterion | Final format |
| 10 | **Final examination** (Week 10) | **Proposal** | Expert Q&A with **genuine questions asked by another person** after the 8–10-minute keynote: **up to 7 minutes, at least three genuine questions, a fourth if time allows** (C12). The speaker handles uncertainty honestly and never guesses. | **Genuine questions asked by another person** (the instructor, plus a second questioner where available). These are **not simulated self-study questions**. One on methods or results; one on limitations or interpretation; one critical or challenging. **At least one is outside the speaker's expertise or beyond the available data.** | Final rubric criterion 9 (and criterion 8 if an answer overstates the evidence) | Expert questioner; unknown questions; everything counts |

### 4.3 Time check for the question counts

| Stage | Questions | Time per question (ask + answer) | Slot | Fits? |
|---|---|---|---|---|
| W2 | 2 | about 15–20 s + ≤ 60 s | 3 min | Yes |
| W4 | ≥ 6 | about 15 s + ≤ 60 s | about 10 min (≥ 7.5 min needed) | Yes |
| Final | 3 (+1) | about 20 s + 60–90 s | ≤ 7 min (3 questions ≈ 4–5.5 min; 4 questions ≈ 5.3–7.3 min) | Yes for 3. A 4th only if earlier answers were short (“if time allows”). |

**Question banks needed** (none written): W2 deck; W3 role cards; L20–L22 practice decks; W4 escalating deck; examiner guidance for the final examination. A deck supplies the question type and the questioner's stance; the wording is adapted to each talk.

---

## 5. Final keynote examination — proposal

**Confirmed:** C1 (format), C4 (visual communication assessed), C12 (Q&A), C13 (live delivery as standard).
**Working proposal, not approved:** the criteria and weights (§5.2), descriptors (§5.4), pass standard (§5.5), timing bands (§5.6), distinction (§5.5) and moderation (§5.8).
**Not changed:** the published rubric in `curriculum.ts` and on `/methodology`, and any database logic.

### 5.1 Current published rubric (`curriculum.ts`, shown on `/methodology`)

| Criterion | Weight |
|---|---|
| Structure and clarity | 20% |
| Voice and delivery | 15% |
| English fluency and intelligibility | 15% |
| Audience engagement | 15% |
| Body language | 10% |
| Medical storytelling | 10% |
| Handling questions | 10% |
| Professional communication | 5% |
| **Total** | **100%** |

### 5.2 Proposed rubric (working proposal)

| # | Criterion | Weight | Change from current |
|---|---|---|---|
| 1 | Structure, clarity and time | 10% | From “Structure and clarity” (20%, split three ways) |
| 2 | Central message and scientific accuracy | 10% | New (from structure) |
| 3 | Opening and conclusion | 10% | New (from structure) |
| 4 | Voice, delivery and intelligibility | 15% | Voice and delivery, now including intelligibility; English fluency is no longer a separate criterion |
| 5 | Stage presence and body language | 10% | Body language, widened |
| 6 | Audience engagement | 10% | From 15%; storytelling folded in |
| 7 | **Visual communication and slide use** | 10% | **New** (C4); assessed separately |
| 8 | **Responsible interpretation of evidence** | 10% | **New**; assessed separately |
| 9 | Handling questions | 10% | Unchanged weight; descriptors extended |
| 10 | Professional communication | 5% | Unchanged weight; narrowed |
| | **Total** | **100%** | |

### 5.3 Rationale

- **Structure split into three criteria (20% → 30% in total).** Architecture and time, message and accuracy, and opening and conclusion are taught in different lessons (L10, L11, L17). Separate scores make the feedback actionable. A complete presentation justifies the higher total weight.
- **English fluency no longer a separate criterion.** Intelligibility stays essential and becomes part of criterion 4, which is proposed as mandatory. Accent is never penalised, and language counts only where it impairs understanding. This avoids scoring language twice and keeps the examination about public speaking.
- **Engagement 15% → 10%, with storytelling included.** A story is one engagement tool among several. A separate storytelling score would reward one device whether or not it suits the talk, and L13–L14 are **not written**.
- **Visual communication (10%)** gives effect to C4. Slides are taught in L12 and assessed live from W2.
- **Responsible interpretation (10%)** keeps the Academy's medical credibility visible: association versus causation, relative versus absolute measures, and stated limitations. It is taught in L03, L06 and L10, and planned for L16 (**not written**).
- **Handling questions and professional communication** keep their weights. The descriptors for questions now cover critical and out-of-scope questions and uncertainty (C12).

### 5.4 Observable descriptors (four levels; proposal)

Levels: **1 Beginning · 2 Developing · 3 Competent · 4 Distinguished**.

| # | Criterion | Competent (3) | Distinguished (4) adds | Developing (2) / Beginning (1) |
|---|---|---|---|---|
| 1 | Structure, clarity and time | Clear sequence of 2–4 parts; every part serves the message; signposted transitions; **duration within the target band (§5.6)**, reached by cutting content, not speed | The structure feels inevitable; time used deliberately | 2: one part drifts, or the **duration is in a Developing band (§5.6)**. 1: no discernible structure, or a **duration under 7:30 (§5.6)**. |
| 2 | Central message and scientific accuracy | One core message stated as a claim and repeated at key points; facts, numbers and terms correct | Memorable, precise wording; simplified without distortion | 2: the message is implicit, or one error is corrected. 1: no message, or uncorrected errors. |
| 3 | Opening and conclusion | Opening: relevance, gap, message, route within about 90 s, no apology. Conclusion: signal, message restated, specific take-home, planned final sentence. | The opening device is answered later; the final sentence is remembered | 2: some jobs missing, or the conclusion is cut short by the 10:30 stop. 1: administrative opening, no conclusion, or ends on “Any questions?” |
| 4 | Voice, delivery and intelligibility | Audible; pace allows comprehension; key results framed by pauses; stress and intonation mark what matters; key terms and numbers recognised; accent not penalised | Purposeful vocal variety throughout | 2: understandable with effort in places. 1: key content not understood. |
| 5 | Stage presence and body language | Deliberate start; stable stance; eye contact with all sections or the lens; purposeful gesture; stillness on key points; manages lectern, microphone and clicker | Movement matches structure; composure under disruption | 2: some distracting habits. 1: reads aloud, faces the screen, or habits dominate. |
| 6 | Audience engagement | Explicit relevance to this audience; at least one concrete example, case or story (fictional or composite, non-identifiable); attention renewed in the middle of the talk | The audience is visibly drawn in | 2: engagement only at the start. 1: none. |
| 7 | Visual communication and slide use | Assertion headlines; one point per slide; data readable in seconds; look–pause–conclude; no reading; accessible; confidential | Visuals make a complex finding immediately clear | 2: some slides overcrowded or read aloud. 1: slides replace the talk, or are unreadable. |
| 8 | Responsible interpretation of evidence | Claims match the design; relative versus absolute measures stated correctly; at least one limitation; hedges and boosters match the evidence | Uncertainty explained in a way that builds trust | 2: one overstatement, corrected in Q&A. 1: causal or clinical claims the evidence does not support. |
| 9 | Handling questions | Listens fully; clarifies; answers directly within about 60–90 s; acknowledges valid criticism; **states uncertainty or the limits of expertise honestly, without guessing**; disagrees courteously with evidence; returns to the message | Turns a difficult question into a clearer message | 2: long, indirect or defensive in places. 1: does not answer, **guesses beyond the evidence**, or loses composure. |
| 10 | Professional communication | Register suited to the international audience; courteous to the chair and questioners; no identifiable patient data; acknowledges collaborators | Models conference conventions naturally | 2: minor lapses. 1: unprofessional conduct, or a confidentiality breach (see §5.5). |

### 5.5 Pass standard (proposal; not approved)

- **Weighted score:** Σ (weight × level ÷ 4). Competent on every criterion gives 75%.
- **Proposed pass**, all of the following:
  - a weighted score of at least **65%** (**proposed threshold, not finally approved**);
  - no criterion at level 1;
  - level 3 or above on criterion 4 (intelligibility) and criterion 8 (responsible interpretation).
- **Proposed automatic Not yet passed:** a confidentiality breach (identifiable patient data). **This is the only automatic rule.** Timing is handled entirely by the bands in §5.6, with no separate timing rule.
- **Proposed distinction:** at least 90%, with no criterion below level 3. Whether to adopt it is open (D-C3).
- **Resit:** a new date; the feedback names the criteria to address.
- **Confirming the thresholds:** they should be confirmed only after L13–L22 exist and after a W6 dress-rehearsal trial.

### 5.6 Timing bands for the presentation (proposal; requires final approval)

These are **proposed assessment rules, not published policy**. The 8–10 minutes refers to the **presentation only**; the Q&A follows separately (up to 7 minutes, C12).

| Presentation duration | Status | Effect on criterion 1 | Effect on the result |
|---|---|---|---|
| 8:00–10:00 | Within the target duration | Can be Competent or Distinguished | None |
| 7:30–7:59 | Outside the target | **Proposed Developing** (at most) | Can still pass if the other rules are met |
| 10:01–10:30 | Outside the target | **Proposed Developing** (at most) | Can still pass if the other rules are met |
| Under 7:30 | Outside the target | Level 1 | **Proposed Not yet passed** (through the “no level 1” rule) |
| Reaches 10:30 | **The presentation is stopped at 10:30** | Developing (the 10:01–10:30 band) | Scored on what was delivered. A conclusion cut off by the stop is scored under criterion 3. Whether a stopped talk should also be Not yet passed is open (D-C6). |

### 5.7 Examination format and Q&A (Confirmed C13, C12)

- **Standard:** live delivery, in person or by video session, with slides shown by screen sharing (basis `live_session`).
- **Exception:** a recording shown live (basis `recording_shown_live`) is allowed only as an **approved adjustment**. It is not a routine option. The Q&A remains live.
- **No upload** is needed in either case.
- **Q&A:**
  - up to 7 minutes;
  - at least three questions, and a fourth if time allows;
  - at least one outside the speaker's expertise or beyond the data;
  - the speaker is never expected to guess.
- **Questioners:** the instructor, plus a second questioner where available.

### 5.8 Recording and confirming the result (proposal)

1. **During the talk:** an observer sheet with time-stamped notes per criterion, and the measured duration.
2. **After the session:** a level for each of the 10 criteria, with one written observation each, plus two strengths and two priorities. The **platform** would compute the weighted score and apply the rules. **This is not implemented.**
3. **Moderation (proposal, D-C4):**
   - the Academic Director or a second assessor reviews every Not yet passed result, every result within 5 points of a threshold, and a 1-in-5 sample;
   - results are released after moderation where it is required.
4. **Records:**
   - a permanent, audited record of assessor, time, basis, levels and comments;
   - the learner can view and export it;
   - no self-assessment;
   - appeals follow a policy that has not yet been written (D-C7).

---

## 6. Content dependencies and approval gates

**Gate rule (C14).**
- No new lesson or workshop becomes a prerequisite until its content and assessment process have been written and approved.
- W2 is not written in full until its blueprint and the prerequisite lessons are approved.
- Planned content is never presented as existing.

| Rule, element or criterion | Depends on | Status of the dependency |
|---|---|---|
| Writing W2 in full | W2 blueprint (§2); **L11 and L12 (v4)**; separate authorisation | Blueprint: **approved for planning (C19)**. **L11, L12: awaiting your final approval.** L10: approved. Writing W2 in full: **not authorised.** |
| W2 criterion 8 (W1 delivery skills); W1 as a checkpoint | **W1** | **Awaiting approval** |
| W2 practice talk; final criterion 8 (association vs causation, relative measures) | **L06** | **Awaiting approval (v3)** |
| Independent W2 structure review | L10 and L11 checkpoint feedback; the feedback workflow (§8.1) | L11 awaiting approval; workflow **not implemented**; interim process open (D-A5) |
| W2 Final Task (plan for W3) | **W3** | **Not written** |
| Checkpoints L16, L17, L29 | **L16, L17, L29** | **Not written** |
| Gating the final examination on L29 and W6 (proposal) | **L29, W6**, the examination workflow | **Not written; not implemented** |
| Q&A stages 2–9 | **L17, L18, L20, L21, L22, W3, W4, W5, W6** | **Not written** |
| Two simulated questions after lesson presentation tasks (C16) | The lessons that contain them (L17, L18, L27, L29, …) and their stage-specific decks | **Not written** |
| Instructor observation and feedback for every W1 learner (C15) | Reconciliation of W1's peer-only route during the W1 review; instructor capacity; the feedback workflow (§8.1) | W1 **awaiting approval**; **operational requirement** until the workflow exists; workflow **not implemented** |
| Final criterion 1 (whole-talk timing, the 10:30 stop) | **L17, W3** | **Not written** |
| Final criterion 6 (stories and examples) | **L13, L14** | **Not written** |
| Final criterion 8 (risk and uncertainty) | **L16** (and L03, L06) | L16 **not written**; L03 approved; L06 awaiting approval |
| Final criterion 9 (critical and out-of-scope questions, uncertainty) | **L20–L22, W4** | **Not written** |
| Automatic fail for a confidentiality breach | **L14** (and L11, L12) | L14 **not written**; L11, L12 awaiting approval |
| Final pass thresholds | L13–L22 and a W6 trial | **Not written** |
| Moderation, resits, appeals | Assessment policies | **Not written** |
| Learner's open next actions shown before workshops | The feedback workflow | **Not implemented** |
| W2 running on the platform | Workshop-engine generalisation (§8.2) | **Not implemented** |

---

## 7. Recommended implementation sequence (proposal)

| Step | Work | Type | Depends on |
|---|---|---|---|
| 1 | Your review of rev8 and the open decisions (§10) | Decision | — |
| 2 | Final approval of L11 and L12 (v4); approval of W1 and L06 | Decision | — |
| 3 | Approval of the W2 blueprint — **done for planning purposes (C19, review of rev7)** | Decision | — |
| 4 | **Feedback workflow, phase 1** (§8.1) | Platform (needs authorisation) | Step 1 |
| 5 | **W2 full content**, for your review | Content (needs authorisation) | Steps 2–3 |
| 6 | **Workshop-engine generalisation** and W2 platform support (§8.2); schedule change W2 120 → 150 minutes | Platform and schedule (needs authorisation) | Step 5 |
| 7 | End-to-end testing of W2 and feedback | Platform | Steps 4–6 |
| 8 | Final rubric approval → update `curriculum.ts` and `/methodology` together | Decision, then small content and site change | Step 1 |
| 9 | Modules 5–8 (L13–L22, W3, W4), using §3 and §4 | Content | Step 5 as template |
| 10 | Modules 9–12 (L23–L30, W5, W6) | Content | Step 9 |
| 11 | Final-examination workflow (§8.3) | Platform | Step 8 |
| 12 | Video production (lesson videos, briefings, model performances) | External | Content approved per item |
| 13 | Speaking Studio, local-first version (approved earlier as a separate stage) | Platform | Unchanged |

---

## 8. Platform development requirements (none implemented)

### 8.1 Feedback workflow

| Requirement | Exists? |
|---|---|
| Submission of lesson assignments | **Exists** |
| `status`, `feedback`, `reviewed_by`, `reviewed_at` columns | **Exist, unused** |
| Checkpoint flag in the assignment specification (content and seed) | No |
| Version history of submissions and reviews (new tables, e.g. `assignment_versions`, `assignment_reviews`) | No (a resubmission currently overwrites the body) |
| Staff review function: assessor roles with MFA, no self-review, checkpoints only, logged | No |
| Review queue with the 5-day target, and a review form | No |
| Learner display, *My feedback* page, next action, “reviewed by an instructor” / “self-assessed” labels | No |
| Resubmission with history preserved | Partly (resubmission works; no history) |
| Dashboard indicator; email notification | No (email needs a provider) |
| Data export and deletion including the new tables; tests (RLS, workflow, export) | No |

### 8.2 Workshop engine (required before W2 can run)

| Requirement | Exists? |
|---|---|
| Saved workshop steps | **W1 only**; `step_key` constraint lists W1's steps; needs a migration |
| Completion rule | **W1 only** (counts W1's rounds); must read the required steps from content |
| Performance component | **W1 only** (`practice-rounds.tsx`, `lesson-tabs.tsx`); to be generalised |
| W2 features: timer with part markers, five-item listener check, Q&A log, question draw, storyboard, rehearsal log, question sheet | No |
| Instructor assessment reading the rubric from content | **Exists**; W2 also needs structured feedback fields (strengths, priorities, next action, the performance assessed) |
| Session booking | No; handled outside the platform at first (§9) |

### 8.3 Final examination

| Requirement | Exists? |
|---|---|
| Rubric data | **Exists (the current eight criteria)**; changes only after approval |
| Final-assessment record: 10 criteria × 4 levels, observations, measured duration, weighted score, rules, moderation state | No |
| Booking; L29 and W6 gating (once approved, C14) | No |
| Moderation queue, result release, learner view and export, appeals reference | No |

**Permissions (all proposals):**
- **Reviews and assessments:** assessor roles with MFA, never for oneself.
- **Moderation:** `academic_director` and `academy_owner`.
- **Learners:** read and export only their own records.
- **Writes:** only through logged security-definer functions with `search_path=''`.

---

## 9. External dependencies and production requirements

| Dependency | Needed for | Status |
|---|---|---|
| **Instructors**: number, qualifications, availability, rubric calibration | Every checkpoint, every workshop, the final examination, moderation, the 5-day target | **Not in place; no capacity is assumed** |
| Video-conferencing tool with data-processing terms | Independent W2 route, live reviews, the final examination | Not selected |
| Scheduling of live sessions | Independent routes, re-observations, the final examination | Not in place (manual at first) |
| Production email provider | Feedback notifications | Not configured |
| Video production (Option A): lesson videos, W1 and W2 briefings, model 5-minute talk with questions, model 10-minute talk, model Q&A sequence | Demonstrations | **Not produced** |
| Assessment policies: appeals, resits, moderation, record retention | Workshops and the final examination | Not written; legal review may be needed |

---

## 10. Decisions still requiring your approval

| ID | Decision | Current proposal |
|---|---|---|
| — | **Content approvals** | Final approval of **L11 and L12 (v4)**; approval of **W1**, including reconciling its peer-only route with C15 (§3.9); approval of **L06** |
| **D-A5** | Interim structure review for the independent W2 route while the feedback workflow does not exist | For example, the instructor gives L10 and L11 feedback by an agreed manual process before the session |
| **D-B3** | Gating | Only L29 and W6 gate the final examination, once written and approved (C14); nothing else blocks progression |
| **D-B4** | Learner-facing status wording | “Submitted — self-assessed”, “Awaiting instructor review”, “Reviewed”, “Needs revision”, “Approved for examination” (L29) |
| **D-C1** | Final rubric: criteria and weights | The ten criteria in §5.2 (working proposal) |
| **D-C2** | Final pass standard | ≥ 65%; no level 1; level 3 or above on criteria 4 and 8; automatic Not yet passed only for a confidentiality breach |
| **D-C3** | Distinction | Adopt “Passed with distinction” (≥ 90%, nothing below level 3), or not |
| **D-C4** | Moderation | All fails, results within 5 points of a threshold, and a 1-in-5 sample |
| **D-C6** | Timing bands | The table in §5.6, including whether a talk stopped at 10:30 can pass |
| **D-C7** | Appeals and resit policy | To be written |
| **D-D2** | W3 question format | At least two role-card questions plus one follow-up |
| **D-E1** | Publishing the revised rubric | Update `curriculum.ts` and `/methodology` together after D-C1 and D-C2 |
| — | **Implementation authorisations** | Steps 4–6 and 8–11 in §7, each separately |

Confirmed in the review of rev2 and no longer open: the former D-A1 (150 minutes, now C6), D-A2 (40-minute route, now C7), D-A3 (Competent rule, now C8), D-B1 (checkpoints, now C9), D-B2 (5-day target, now C10, as a proposed service standard), D-C5 (format, now C13), D-D1 (final Q&A, now C12) and D-D3 (scope of the two-question rule, now C11). Confirmed in the review of rev7: D-A4 (W2 blueprint approved for planning purposes, now C19). Confirmed in the review of rev6: D-A7 (practice talk as a labelled fictional fallback, now C17) and D-A8 (removed: no additional slide safeguard, now C18). Confirmed in the review of rev3: D-A6 (instructor feedback in every workshop, including W1, now C15) and D-D4 (simulated questions in self-study, now C16).

---

## 11. Authorised video-wording corrections (made with this plan)

**Scope.** Only the `demonstration` text of L01, L02, L03, L08 and L09 was changed, one passage per lesson. Every new version uses the wording that L04–L07 and L10–L12 already use (“has not yet been recorded. It will…”). The curriculum seed (`supabase/migrations/20261125000003_curriculum_content.sql`) was regenerated from the lesson source; its only changes are these five passages. The handouts do not contain the demonstration text and are unchanged.

| Lesson | Before | After |
|---|---|---|
| **L01** | “The instructor video shows the two openings from the congress example delivered back to back, then a short Q&A in which a fast question is clarified with the phrases from this lesson. Watch for where the speaker pauses, how the first sentence states a purpose, and how a key term is said slowly the first time it appears.” | “The instructor video for this lesson has not yet been recorded. It will show the two openings from the congress example delivered back to back, then a short Q&A in which a fast question is clarified with the phrases from this lesson. When it is available, watch for where the speaker pauses, how the first sentence states a purpose, and how a key term is said slowly the first time it appears.” |
| **L02** | “The instructor video demonstrates the four-in, six-out breathing pattern, then delivers the orthopaedic opening twice: first rushed and without pauses, then as rehearsed. It ends with a staged “blank” and the three-step recovery.” | “The instructor video for this lesson has not yet been recorded. It will demonstrate the four-in, six-out breathing pattern, then deliver the orthopaedic opening twice: first rushed and without pauses, then as rehearsed. It will end with a staged “blank” and the three-step recovery.” |
| **L03** | “The instructor video shows the same speaker giving two self-introductions: one generic and one built around three chosen words. It then presents the research fellow’s results statement in its first and revised versions.” | “The instructor video for this lesson has not yet been recorded. It will show the same speaker giving two self-introductions: one generic and one built around three chosen words. It will then present the research fellow’s results statement in its first and revised versions.” |
| **L08** | “The instructor video shows one key-result sentence delivered three ways — monotone, exaggerated and purposeful — followed by the same passage recorded from the back of a lecture theatre with and without breath support. It ends with a two-minute voice warm-up you can follow.” | “The instructor video for this lesson has not yet been recorded. It will show one key-result sentence delivered three ways — monotone, exaggerated and purposeful — followed by the same passage recorded from the back of a lecture theatre with and without breath support. It will end with a two-minute voice warm-up you can follow.” |
| **L09** | “The instructor video shows the same two-minute excerpt three times: behind the lectern with no movement; with distracting habits; and with a grounded stance, sectioned eye contact, enumerating and contrasting gestures and a still delivery of the key message. A short online segment demonstrates camera height, framing and looking into the lens.” | “The instructor video for this lesson has not yet been recorded. It will show the same two-minute excerpt three times: behind the lectern with no movement; with distracting habits; and with a grounded stance, sectioned eye contact, enumerating and contrasting gestures and a still delivery of the key message. A short online segment will demonstrate camera height, framing and looking into the lens.” |

**Other mentions of “video” in these five lessons were checked and left unchanged.** They refer to the learner's own recordings (L09 exercise and assignment), video calls (L09 online presence), research on video clips (L09 evidence note), or a phrase-bank example about a video file (L01). None of them implies that an instructor video exists.

---

## 12. What has not been implemented

- **W2:** not written in full (blueprint only). Its materials, practice talk, question deck and videos do not exist.
- **Schedule:** W2's scheduled length in `lessons.ts` is still 120 minutes; the confirmed 150 minutes has not been applied.
- **Feedback workflow:** no instructor review of lesson assignments, no version history, no *My feedback* page and no notifications.
- **Workshop engine:** still restricted to W1, so W2 cannot run on the platform.
- **Final examination:** no workflow exists. The published rubric (`curriculum.ts`, `/methodology`) is unchanged.
- **Unwritten content:** L13–L30 and W3–W6 are not written. Every rule in this plan that depends on them is listed in §6.
- **W1 under C15:** W1's text still describes a peer-only facilitated route. Instructor observation and feedback for every W1 learner is an operational requirement, not a platform feature. No workflow enforces it.
- **Question decks:** none of the stage-specific decks used for simulated self-study questions (C16) exists.
- **Other items:** no instructor capacity, video-conferencing tool, email provider, video package or assessment policies are in place.
- **Speaking Studio and AI teachers:** not built (unchanged).
- **The only change made under this plan:** the five video-wording corrections (§11, commit `2b3f3c9`).

---

## 13. Revision history and consistency review

| Revision | Date | Summary |
|---|---|---|
| rev1 | 28 November 2026 (commit `2b3f3c9`) | First plan |
| rev2 | 28 November 2026 (not committed) | Ten corrections after the Owner's review: instructor-led W2, timing, independent route, Competent basis, answering guide, workload, final timing, final Q&A time, examination format, scope of the two-question rule |
| rev3 | 28 November 2026 (not committed) | Clean rewrite incorporating the decisions confirmed in the review of rev2 (C6–C14); confirmed decisions separated from proposals; one timing table; dependency and approval table; a list of what has not been implemented |
| rev4 | 28 November 2026 (not committed) | D-A6 and D-D4 resolved as C15 and C16 (§1.2a). Changes: W1 instructor-feedback requirement (§3.1, new §3.9, §6, §10, §12); simulated versus genuine questions (§2.5, §4.1, §4.2, §6, §12); W1 workload 15 → 20 min, totals 260–320 min and about 52–64 h (§3.5); consistency review updated. No other decision or proposal changed. |
| rev5 | 28 November 2026 (not committed) | §4.2 stage 10 (final examination): “Simulated expert Q&A” replaced with genuine questions asked by another person, explicitly not simulated self-study questions, with all C12 requirements restated. No other decision or proposal changed. |
| rev6 | 28 November 2026 (not committed) | W2 blueprint only. The listener check moved to immediately after the talk and before the questions, in both routes and both performances (§2.4, §2.5, §2.6, §2.8, §2.12, §2.13). Criterion 6 bands made mutually exclusive (§2.9). Proposed slide safeguard added as D-A8, separate from C8. Three eligible presentation formats, with the practice talk as D-A7 (§2.3). Independent-route pre-work made explicit (§2.5). Totals unchanged at 150 and 40 minutes. No other decision or proposal changed. |
| rev7 | 28 November 2026 (not committed) | Independent route: explicit final instructor feedback after Performance 2 (comparison, improvements, remaining work, assessment outcome, Competent or not), separate from the next action; still 40 minutes, with the buffer reduced from 4 to 1 minute. The same final-feedback content applies in the facilitated route (feedback 3 + next action 1 within the 15-minute slot) (§2.5, §2.8). D-A7 resolved as C17 (practice talk kept as a labelled fictional fallback: §2.3, §2.10, §2.14). D-A8 removed as C18 (no additional slide safeguard; C8 unchanged: §1.3, §2.9, §10). No other decision or proposal changed. |
| rev8 | 28 November 2026 (not committed) | Approval status only. The W2 blueprint (rev7) is recorded as approved for planning purposes (C19, new §1.2c). D-A4 is removed from §10. Status wording is updated in §1.3, §2 (status line and the pre-work rescheduling note), §3.1 (W2 row), §6 (writing W2) and §7 (step 3). No content, timing, rule or other decision changed; all other §10 decisions remain open. |
| rev9 | 28 November 2026 (not committed) | Editorial only: the approved W2 blueprint bullet removed from §1.3 (a list of proposals that are not approved), and §7 step 1 now refers to rev8 instead of rev3. No other change. |

**Consistency review of rev3** (checks performed on this document):

| Check | Result |
|---|---|
| W2 facilitated agenda | Segments add up to 150 min (10 + 15 + 55 + 10 + 45 + 10 + 5). Performance 1: 1 + 6 + 2 (check) + 3 (questions) + 6 = 18 min × 3 = 54 min, within the 55-minute block. Performance 2: 1 + 6 + 1 (check) + 3 (questions) + 3 (final feedback) + 1 (next action) = 15 min × 3 = 45 min. |
| Independent session | Segments add up to 40 min (2 + 6 + 2 + 3 + 7 + 3 + 6 + 2 + 3 + 4 + 1 + 1), including a complete second performance. Neither performance, neither listener check and neither question session was shortened; the buffer went from 4 to 1 min to fit the final feedback (4) and the next action (1). Pre-work is completed before the session. |
| Feedback after Performance 2 | Explicit final instructor feedback (comparison, improvements, remaining work, assessment outcome, Competent or not), followed by a separate next action, in §2.5 (sequence box, facilitated agenda, independent table) and §2.8, for both routes |
| Listener-check sequence | Talk → listener check → two questions → feedback, identical in §2.4, §2.5 (sequence box, facilitated agenda, independent table), §2.6, §2.8, §2.12 and §2.13, for both performances and both routes |
| W2 time descriptors (§2.2, §2.4, §2.5, §2.9 criterion 6, §2.13) | All use a target of 4:30–5:30 and a stop at 6:00. Criterion 6 bands are mutually exclusive: 4:30–5:30 Competent; 4:00–4:29 or 5:31–6:00 (concluded) Developing; under 4:00, or stopped at 6:00 before the conclusion, Beginning. |
| W2 Competent rule | C8 is stated identically in §1.2, §2.9 and §2.11. No additional slide safeguard exists (C18), and criterion 5 is not a mandatory criterion. |
| Statuses | Workshop Completed is separate from Competent everywhere; only an instructor sets Competent; self-assessed and instructor-reviewed are distinguished (§3.4) |
| Question minimums | Two for programme practice (genuine in workshops, simulated in self-study) and three genuine questions in the final examination. Stated in §1.2 (C11, C12), §1.2a (C16), §4.1, §4.2 and §5.7. Every listed presentation stage has at least two questions. The time check in §4.3 confirms they fit. |
| Simulated vs genuine questions | Every self-study question set (§2.5 independent self-practice; §4.1; §4.2 stages 2, 4, 5, 6) is labelled simulated self-practice. None is described as audience interaction or as a substitute for workshop Q&A. Genuine questions are required in W2–W6 and the final examination. |
| W1 instructor feedback | C15 is applied identically in §1.2a, §3.1, §3.5 (workload), §3.9, §6, §10 and §12. It is always described as an operational requirement, not a platform feature, with W1's text to be reconciled during its review. |
| Final timing | The single table in §5.6, referenced from §5.4 and §5.5. There is no other timing-based automatic rule; the only automatic rule is a confidentiality breach. |
| Final-examination format | Live as standard; recording shown live only as an approved adjustment (§1.2 C13, §5.7) |
| Checkpoints | Identical lists in §1.2 C9, §3.1 and §3.2. L09 and L12 are self-assessed everywhere. |
| 5-day target | Always qualified as a service standard requiring capacity (§1.2 C10, §3.5, §9) |
| Workload | Rows add up to 260–320 minutes per learner; about 52–64 hours for a cohort of 12 |
| Dependencies | Every item not yet written is marked “Not written” in §2–§6; L11 and L12, W1 and L06 are marked as awaiting approval wherever they matter |
| Cross-references | Every section reference points to an existing section |

**Open items after the rev4 review:**

1. **Schedule.** `lessons.ts` still lists W2 as 120 minutes, while C6 confirms 150 minutes. This is intentional until implementation is authorised (§12).
2. **W1 text.** C15 is confirmed, but W1's source still describes a peer-only facilitated route. This is content work for the W1 review and approval (§3.9), not an open decision. W1 is not changed by this plan.

*End of plan (rev9). No implementation begins until you have reviewed rev9 and authorised specific steps.*
