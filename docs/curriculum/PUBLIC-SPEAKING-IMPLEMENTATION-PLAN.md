# Public Speaking Implementation Plan — The Medical Speaking Academy

**Status:** planning document for the Academy Owner's review. **Nothing in this plan is implemented.**
**Date:** 28 November 2026 · **Based on:** `PUBLIC-SPEAKING-CURRICULUM-AUDIT.md` (commit `11f79d9`) and a fresh check of the source files listed in §0.
**Change made with this plan:** the five authorised video-wording corrections (§11). No other source file, application code, database logic, quiz, assessment rule or published rubric was changed.

---

## 0. Sources verified for this plan

| Area | Source | Finding that shapes the plan |
|---|---|---|
| Curriculum and rubric | `src/content/curriculum.ts` | 12 modules, 30 lessons, 6 workshops. The current final rubric has eight criteria; its weights are in §5.1. It is shown publicly on `/methodology`. |
| Schedule | `src/content/lessons.ts` | W2 is scheduled for Week 4, 120 minutes. W3: Week 6. W4: Week 7. W6: 150 minutes. |
| Authored lessons | `src/content/lessons/l01.ts`–`l12.ts` | L10's assignment says the message map is “the starting point for Workshop II”. L11 asks how to shorten the opening and closing for a five-minute slot. L12 forbids slide uploads (“describe slides in words”). |
| W1 | `src/content/workshops/w1.ts` | The method to reuse: the same material delivered several times, first take measured, listener comprehension check, structured logs, pressure cards, three-level rubric, Workshop Completed versus instructor-confirmed Competent. |
| Assignment storage | migration `…0002`, table `assignment_submissions` | One row per learner and lesson (`unique (user_id, lesson_id)`), with columns `body`, `status` (`submitted` / `needs_revision` / `approved`), `feedback`, `reviewed_by` and `reviewed_at`. A resubmission **overwrites** the body and resets the status to `submitted`, so no history is kept. Lesson completion requires only that a submission exists. |
| Staff assessment | migration `…0005`, `record_workshop_assessment` | Workshops only. MFA (aal2) required; no self-assessment. Reads the number of criteria and the competence rule **from the workshop's content**, so any workshop with a `rubric` and `competence` rule can use it. Stores levels, the Competent result, one comment, and a basis (`live_session` or `recording_shown_live`). Sets the Final Task submission to `approved` or `needs_revision`. |
| Workshop practice data | migration `…0004`, `workshop_progress` | `step_key` is restricted by a check constraint to **W1's eight step names**. The workshop completion rule counts `round1`–`round3`. The components `practice-rounds.tsx` and `lesson-tabs.tsx` also hard-code W1's rounds. **W2 cannot run on the current schema without a migration.** |
| Staff screens | `src/app/(app)/app/staff/assessments/*` | The workshop assessment list and form exist and read the rubric from content (reusable). **There is no screen for lesson assignments.** |
| Roles | `src/lib/auth.ts` | Assessor roles: `instructor`, `assessor`, `academic_director`, `academy_owner`. |

---

## 1. Confirmed Academy Owner decisions (28 November 2026)

| # | Decision | Consequence in this plan |
|---|---|---|
| 1 | Final examination: an 8–10-minute keynote-style scientific presentation followed by Q&A | §5. The 15-minute keynote is not a programme outcome. |
| 2 | Human instructor feedback on selected key lesson assignments and on every workshop | §3, §4, §8 |
| 3 | Q&A starts in W2; every presentation from W2 onwards is followed by at least two audience questions | §2, §6 |
| 4 | Visual communication and slide presentation are explicitly assessed in the final examination | §5 (a separate criterion is proposed) |
| 5 | Video-wording corrections in L01, L02, L03, L08 and L09 are authorised | Done; §11 |

---

## 2. Workstream A — W2 Structure Clinic: instructional blueprint

### 2.1 Purpose and position

- **Slot:** Module 4 (Presentation Architecture), Week 4, after L10–L12.
- **Role in the programme:** the first workshop in which a learner delivers a **complete** scientific presentation. W1 asked for a 2–3-minute extract and assessed delivery. W2 asks for a whole 5-minute talk, including slides and two audience questions, and assesses it as a presentation: structure, message, slides, time and answers, with W1's delivery skills carried over.
- **What W2 keeps from W1:**
  - the same talk is delivered more than once, so improvement is visible;
  - the first take of each performance is measured;
  - a listener comprehension check;
  - structured logs;
  - three rubric levels;
  - two statuses, Workshop Completed and instructor-confirmed Competent;
  - privacy (recordings stay on the learner's device);
  - accessibility adjustments.
- **What W2 changes:**
  - **Length:** the unit is a full 5-minute talk, not an extract.
  - **Practice stations:** there are none. The practice is the build, the peer clinic and the revision.
  - **Pressure:** the source of pressure is the time limit and the audience questions, not pressure cards.
  - **Who must be present:** an instructor or a live peer audience is required. Slides must be *seen*, and the learner must answer questions *asked by someone else*.

### 2.2 Learning outcomes (proposed)

By the end of W2 the learner can:

1. build a 5-minute scientific presentation around one core message with two or three supporting points, each linked to its evidence;
2. deliver it within 4:30–5:30 minutes, with an opening (relevance, gap, message, route), signposted transitions and a planned conclusion;
3. present 4–7 slides live by speaking from them (look, pause, conclude) rather than reading them;
4. make the core message and the key number understood by a listener after one hearing;
5. answer two audience questions clearly, briefly and honestly, and return to the message;
6. use feedback to improve a second delivery of the same talk.

### 2.3 Prerequisites and inputs

- **Lessons:** L10 (message map), L11 (opening and closing) and L12 (slides) completed. Their assignments feed W2 directly.
- **Material:** a real talk the learner will give, or has given, that can be cut to five minutes. If the learner has none, they use the **Academy practice talk**, a fictional 5-minute talk with slide descriptions. Its findings must be internally consistent and stated as associations, following the L06 accuracy rules.
- **Recording set-up** as in W1 (own device; recordings never uploaded).

### 2.4 The 5-minute presentation structure (taught in the Briefing and the Workbook)

| Part | Target time | Jobs (source lesson) |
|---|---|---|
| Opening | 0:00–0:50 | Relevance, gap, core message, route; no apology; planned first sentence (L01, L02, L11) |
| Supporting point 1 | ≈ 1:00 | One assertion headline; evidence; one protected number (L07, L10, L12) |
| Transition | 5–10 s | A signpost linking point 1 to point 2 (L06, L11) |
| Supporting point 2 (and point 3 if needed) | ≈ 1:00 each | Same pattern; at most three points (L10) |
| Interpretation and limitation | ≈ 0:30 | What the evidence means, stated as strongly as it allows; one limitation (L03, L06) |
| Conclusion | 0:30–0:40 | Concluding signal, message in the same words as the opening, take-home or call to action, planned final sentence; no “Any questions?” as the ending (L11) |
| Two audience questions | ≤ 1:00 per answer | §2.7 |

Slides: 4–7 in total, assertion–evidence, readable from the back row, no identifiable patient information.

### 2.5 Workshop structure and timing

Two routes, as in W1. Learners prepare beforehand, so the live session is spent on performance and feedback, not on building the talk.

**Pre-work (independent, before the session; about 90–120 minutes)**

| Step | Learner does | Output |
|---|---|---|
| P1 Readiness Check | Five questions on L10–L12 (pass: at least 4 of 5, as in W1) | Passed check |
| P2 Storyboard | Fill in the 5-minute storyboard: message, points, evidence per point, transitions, limitation, close, slide headline per part | Storyboard (typed into the platform) |
| P3 Slides | Build 4–7 slides on their own device; run the L12 readability and confidentiality checklist | Checklist completed (slides stay on the learner's device) |
| P4 Timed rehearsals | Rehearse aloud twice with a timer; record one on their own device; note the time per part | Rehearsal log: total time, time per part, one change |
| P5 Anticipated questions | Write the three questions they expect and a ≤ 60-second answer to each | Question sheet |

**Facilitated session (group of three, 120 minutes, the current scheduled length)**

| Time | Step | What happens |
|---|---|---|
| 0:00–0:10 | Briefing | Rubric, roles (speaker, timekeeper, questioner and listener), privacy rules for showing slides, the question rule |
| 0:10–0:25 | Structure clinic | Each learner shows their storyboard for 5 minutes. A peer editor and an outside-specialty listener use role cards to check: is the message a claim? Is every point linked to it? Is the limitation stated? One change per learner. |
| 0:25–1:15 | Performance 1 (3 × about 16 min) | 5-minute talk with slides shown live · two questions (≤ 1 min per answer) · listener comprehension check (2 min, written) · feedback (about 6 min, protocol in §2.8) |
| 1:15–1:25 | Revision | Each learner makes the **two** changes chosen in feedback (one structural, one delivery or slide). The message and content stay the same. |
| 1:25–1:55 | Performance 2 (3 × about 10 min) | The same talk again · two **new** questions · listener check repeated (1 min) · one-line feedback |
| 1:55–2:00 | Debrief | Each learner names the change that made the biggest difference. The Final Task is explained. |

The timing is tight but workable for three learners. **Decision D-A1 (§10):** keep 120 minutes, or extend to 150 minutes (as W6), which allows full feedback after Performance 2 and a four-person group.

**Independent route (no group)**

1. Pre-work as above.
2. **Self-practice performance**: record the full talk on their own device, answer two questions from the question deck (drawn at random by the platform), complete the self-assessment and log. A listener is recommended.
3. **Live review session** with an instructor, about 30 minutes by video call. The learner presents the full talk, sharing slides on screen; the instructor asks two questions and a listener check is done verbally; then feedback; then a repeat of the talk, or of its two weakest parts if time is short. **Decision D-A2:** whether a repeat of the full talk is required in the live session.
4. Final Task.

Showing slides on screen is not an upload. Nothing is stored by the Academy (§2.10).

### 2.6 Listener comprehension check (structured)

This extends W1's method from a 2–3-minute extract to a complete talk. Straight after the talk and before the questions, each listener writes down:

1. the speaker's core message in one sentence;
2. the supporting points they remember (up to three);
3. the key number and what it refers to;
4. what the speaker asked the audience to think or do;
5. **one moment where they lost the thread** (or “none”).

The speaker compares the answers with their storyboard and records matches in the log, giving a score of 0–4 for items 1–4 plus the note for item 5. A match means the meaning is correct, not the exact words. In the independent route, the instructor acts as listener in the live session. For self-practice, a delayed self-check is used as in W1 and labelled as self-assessment.

### 2.7 The two audience questions (W2 level; see §6)

- **Q1 — Understanding.** A clarification or explanation question, for example: “Could you explain what you mean by…?” or “How did you measure…?”
- **Q2 — Relevance.** An application or “so what?” question, for example: “What would this change in practice?” or “Would this apply in a smaller hospital?”
- Questions come from a W2 **question deck** sorted by type. The questioner chooses one card of each type, adapted to the talk. Hostile or trick questions are excluded at this level.
- **The learner must:**
  - listen fully;
  - clarify if needed;
  - answer in 60 seconds or less;
  - answer the question that was asked;
  - say honestly if they do not know;
  - finish by linking back to the message where natural.

### 2.8 Feedback process

**Peer and facilitator feedback after Performance 1** (about 6 minutes; extends W1's feedback phrases):

1. One specific strength, tied to a moment in the talk.
2. Two priorities: one about **structure** (message, points, transitions, conclusion, time) and one about **delivery, slides or answers**.
3. One next action for Performance 2 (“In your second delivery, try…”).
4. Listener-check result, read aloud: “I wrote your message as…”.

**Instructor feedback**, recorded in the platform for the learner to keep:

- rubric levels, with one observation per criterion;
- two strengths;
- two priorities;
- **one action before the next performance (W3)**;
- the assessment basis (live session, or recording shown live).

Instructor feedback is required for every learner in W2 (Owner decision 2), in either route.

### 2.9 Performance rubric (proposed; three levels as in W1)

| # | Criterion | Competent (observable) | Developing | Beginning |
|---|---|---|---|---|
| 1 | Opening | Within about 50 seconds the speaker states relevance, the gap, the core message and the route; the first sentence is planned; no apology or administration | Two or three of the jobs are done, or the opening takes longer than about 75 seconds | The message is absent from the opening, or it starts with apology or administration |
| 2 | **Core message and structure** (mandatory) | The listener reports the core message correctly; two or three supporting points are each linked to evidence; nothing irrelevant | The message is reported partly correctly, or one point is not linked to it | The listener cannot report the message, or the talk is a list of findings |
| 3 | Transitions and signposting | Every move between parts is signposted; the listener can say where the talk was at any point | Some transitions are signposted | No signposting; the listener loses the thread |
| 4 | Conclusion | A concluding signal; the message restated in the same words; a specific take-home; a planned final sentence | The message is restated but the take-home is vague, or the talk fades out | No conclusion, or it ends on “Any questions?” / “That's all” |
| 5 | Slides and visual support | Assertion headlines; data readable in seconds; the speaker looks, pauses and concludes; no reading from slides | Most slides support speech, but one is overcrowded or read aloud | Slides are text documents read aloud, or the speaker faces the screen |
| 6 | **Time management** (mandatory) | 4:30–5:30; under time pressure the speaker cuts content, not speed | 4:00–4:29 or 5:31–6:00, or speeds up at the end | Under 4:00 or over 6:00, or the conclusion is not reached |
| 7 | Answering questions | Both questions understood (clarified if needed), answered directly within about 60 seconds, honestly, linked back to the message | One answer is unclear, too long or off the question | Answers do not address the questions, or the speaker cannot respond |
| 8 | Delivery and presence (carried over from W1) | Audible; key result framed by pauses; eye contact with the audience or lens; stillness on the key message | Delivery mostly supports the talk, with lapses | Delivery obscures the talk (rushing, reading, inaudible) |

- **Competent rule (proposed):** Competent in at least 6 of the 8 criteria, including criteria 2 and 6, and no criterion at Beginning. (Decision D-A3)
- **Assessment principles from W1 apply:** accent is never penalised; pace is diagnostic, not a target; fillers are judged in context; natural delivery is preferred to visible technique.

### 2.10 Privacy and slides shown live

- Slides are shown on the room projector or by screen sharing during the live session. The Academy, facilitators and peers do not copy, photograph or keep them.
- Learners must remove identifiable patient information and unpublished confidential data from their slides, or use the practice talk.
- Learners record only themselves. Recordings stay on their device, as in W1.
- **Video-conferencing tool:** the independent route needs one. Choosing it, with its data-processing terms, is an external dependency (§9).

### 2.11 Completion rule (proposed)

- **Workshop Completed:**
  - Readiness Check passed;
  - storyboard, rehearsal log and question sheet submitted;
  - Performance 1 and Performance 2 logged, each with its listener-check result and the two questions answered;
  - Final Task submitted.
- **Competent:** an instructor observed the learner's performance (live, or a recording shown live) and confirmed it using the rubric. **Self-assessment never sets Competent.**
- **If Competent is not reached:** the learner books another observed performance of the same or a revised talk. The instructor's “one action” states what must change.
- **Final Task:** a 250–400-word analysis covering:
  - the differences between Performance 1 and Performance 2, with evidence from the listener checks;
  - how they answered the two questions and what they would say now;
  - two strengths and two priorities;
  - the plan for the 10-minute talk in W3.

### 2.12 Learner instructions (outline of what will be written)

- **Briefing tab:**
  - what W2 is for and how it differs from W1;
  - the 5-minute structure;
  - the rubric and the two statuses;
  - the question rule;
  - privacy and slides;
  - adjustments.
- **Pre-work tab:** the five pre-work steps (P1–P5), with templates.
- **Performance tab:**
  - a timer;
  - the listener-check form;
  - the question-deck draw (independent route);
  - the self-assessment on the eight criteria;
  - the log for each performance.
- **Workshop Pack tab:** downloadable materials (§2.14).
- **Final Task tab.**

### 2.13 Facilitator instructions (outline)

- **Before the session:**
  - set-up (projector or screen share, timer, printed role cards and question deck);
  - confirm that learners have completed the pre-work.
- **Running the session:**
  - the agenda in §2.5, with timing cues (“two minutes”, “one minute”);
  - how to stop a talk at 6:00;
  - how to choose questions suited to the talk;
  - how to run the listener check without coaching;
  - the feedback protocol (§2.8);
  - an observer sheet with the eight criteria and space for time-stamped observations.
- **Common difficulties:**
  - talks that are too long;
  - messages that are topics;
  - slides read aloud;
  - answers that drift.
- **Assessment:** observing for the Competent status, recording it in the platform, and the boundary between peer feedback and instructor assessment.

### 2.14 Required materials

| Material | Status |
|---|---|
| W2 Participant Workbook: storyboard, timing map, slide checklist, rehearsal log, anticipated-questions sheet, listener-check card, Q&A log, revision plan | To be written |
| W2 Assessment Rubric (eight criteria with descriptors and examples) | To be written (draft in §2.9) |
| W2 Question Deck: understanding and relevance cards, with guidance for questioners | To be written |
| W2 Role Cards: peer editor, outside-specialty listener, timekeeper, questioner | To be written |
| W2 Facilitator Guide with observer sheet | To be written |
| Academy practice talk (fictional, 5 minutes, slide descriptions) | To be written; findings must follow the L06 accuracy rules |
| Model performance video: a complete 5-minute talk with two questions, annotated | **Planned, not produced** (external production) |
| Briefing video | **Planned, not produced** |

**Dependency:** W2 builds directly on L11 and L12, which are still awaiting your final approval (v4). The project rule is that a workshop is written only after its lessons are approved.

---

## 3. Workstream B — Recommended instructor-feedback checkpoints

### 3.1 Selection criteria

An assignment becomes an instructor checkpoint when **at least two** of these hold:

- (a) its output is reused in a later performance;
- (b) errors in it are hard to detect by self-assessment (for example a topic mistaken for a message, or an overstated claim);
- (c) it calibrates the learner's development early;
- (d) it protects scientific accuracy.

Every workshop is reviewed (Owner decision 2).

### 3.2 Verification of the audit's proposals (L03, L09, L11, L12)

| Audit proposal | Verified against the source | Recommendation |
|---|---|---|
| **L03** Ten-week development plan | Written plan based on a baseline recording that stays on the learner's device. Goals must be observable and if–then plans realistic. L30 is meant to revisit it. Meets (b) and (c). | **Keep.** Early calibration; the instructor checks that the goals are observable and relevant. |
| **L09** Presence plan | Based on a video audit the instructor cannot see. Body language is observed directly in W1 about a week later (criterion 5). Meets only (c), weakly. | **Do not make it a checkpoint.** W1 gives better feedback on the performance itself. Keep it as a self-assessed assignment. |
| **L11** Scripted opening and closing | Feeds the W2 opening and conclusion; errors in the opening's jobs and in the accuracy of the vignette are hard to self-detect. Meets (a), (b) and (d). | **Keep.** Review before W2. |
| **L12** Slide set review | By design, slides are described in words, not seen. W2 now assesses slides shown live. A written review would duplicate W2 with less evidence. Meets (a) only. | **Do not make it a checkpoint.** Slides are reviewed live in W2. |
| *Not proposed in the audit:* **L10** Message map | The learner's message map, explicitly “the starting point for Workshop II”. A topic mistaken for a message, and a verb stronger than the evidence, are the most common and most consequential errors. Meets (a), (b) and (d). | **Add.** The most valuable single lesson review. |

### 3.3 Recommended checkpoints across the 12 modules

| Module | Item | Checkpoint type | Why | Blocks progression? (proposal) |
|---|---|---|---|---|
| 1 | **L03** Development plan | Lesson review | Calibrates goals; baseline for L30 | No |
| 3 | **W1** Voice and Presence Lab | Workshop assessment (exists) | Delivery, observed | No (Competent can follow later) |
| 4 | **L10** Message map | Lesson review | Feeds W2; accuracy of the claim | No, but it must be **submitted** before W2 (it already is a requirement of L10) |
| 4 | **L11** Opening and closing | Lesson review | Feeds W2 | No |
| 4 | **W2** Structure Clinic | Workshop assessment | First complete talk + Q&A | No |
| 6 | **L16** Explaining data, risk and uncertainty (to be written) | Lesson review | Scientific accuracy; absolute vs relative risk | No |
| 7 | **L17** Ten-minute research talk plan (to be written) | Lesson review | Feeds W3 | No |
| 7 | **W3** Conference Simulation | Workshop assessment | 10-minute talk + Q&A | No |
| 8 | **W4** Unexpected Questions | Workshop assessment | Challenging Q&A | No |
| 9 | **W5** Media Interview Simulation | Workshop assessment | Interview Q&A | No |
| 11 | **W6** Group Coaching and Dress Rehearsal | Workshop assessment | Full keynote rehearsal | Yes, proposed: the final examination is booked only after W6 is reviewed |
| 12 | **L29** Final keynote preparation plan (to be written) | Lesson review, **gating** | The instructor approves the topic, scope and accuracy of claims before the examination | **Yes** (proposed) |
| 12 | **Final keynote** | Final assessment | §5 | — |

**Result:** 6 lesson checkpoints (L03, L10, L11, L16, L17, L29), 6 workshops and the final examination. Every other assignment stays self-assessed, and the platform says so clearly (§4.4).

**Decision D-B1:** confirm this list, in particular removing L09 and L12 and adding L10.

---

## 4. Instructor and learner feedback workflows

### 4.1 Statuses (as the learner sees them)

| Item type | Statuses | Meaning |
|---|---|---|
| Self-assessed assignment | **Submitted — self-assessed** | No instructor review. Self-check criteria are shown as such. |
| Lesson checkpoint | **Awaiting review** → **Reviewed** or **Needs revision** → (resubmit) → **Reviewed** | *Reviewed* means the instructor has given feedback and the work meets the standard for that lesson. *Needs revision* means the learner must change specified points and resubmit. For L29 only, *Reviewed* is shown as **Approved for examination**. |
| Workshop | **Workshop Completed** (activities) and, separately, **Competent** (instructor-confirmed) or **Not yet Competent — next action** | As in W1, now for every workshop. Feedback comment always attached. |
| Final examination | **Booked** → **Assessed — awaiting moderation** (where required) → **Passed**, **Passed with distinction** (if adopted, D-C3) or **Not yet passed — resit plan** | §5.6 |

Mapping to the existing database values:

- *Reviewed* → `approved`;
- *Needs revision* → `needs_revision`;
- *Awaiting review* → `submitted` on a checkpoint lesson;
- *Submitted — self-assessed* → `submitted` on a non-checkpoint lesson.

The learner-facing word “Reviewed” avoids implying a grade for formative work.

### 4.2 Feedback format (for every instructor review)

Structured, so it is specific and actionable:

1. **Strengths** — one or two, each tied to something in the work.
2. **Priorities** — up to two, each naming what to change and why.
3. **Next action** — one concrete thing to do before the next performance, named (for example: “before W2, rewrite your message as a claim with a verb that matches an observational design”).
4. For workshops: **rubric levels** with one observation per criterion.
5. Optional: **resubmission requirements** (for Needs revision only).

Minimum lengths and a short instructor guide (with examples of useful and non-useful feedback) prevent generic comments. Feedback is judged on the work, never on accent.

### 4.3 Instructor workflow

1. A **review queue** lists checkpoint submissions and workshops awaiting assessment, oldest first, with the learner, item, date submitted and days waiting.
2. The instructor opens the submission and sees:
   - the brief;
   - the lesson's criteria;
   - the learner's previous feedback on related items (for example L10 when reviewing L11).
3. The instructor writes structured feedback and sets *Reviewed* or *Needs revision*. For workshops, they record the levels and the basis (live session, or recording shown live).
4. The review is saved as a new, permanent record. Earlier reviews and submissions stay visible.
5. The learner is notified (§4.5).
6. Optional moderation by the Academic Director (§5.6): needed for the final examination, sampling for the rest.

**Workload estimate per learner (instructor time; estimates for planning, not a statement of available capacity)**

| Item | Activity | Estimated minutes |
|---|---|---|
| 6 lesson checkpoints | Read and write structured feedback (10–15 min each), plus about 30% resubmissions (5–10 min each) | 75–110 |
| W1 | Observe Round 3 (about 5 min) + record assessment (10 min) | 15 |
| W2 | Observe one performance with questions (10 min) + feedback (10 min); independent route: 30-minute live session | 20–30 |
| W3 | 10-minute talk + Q&A (15 min) + feedback (15 min) | 30 |
| W4 | Q&A round (10–15 min) + feedback (10 min) | 20–25 |
| W5 | Interview (10 min) + feedback (10 min) | 20 |
| W6 | Group session (150 min, shared by the group) + individual feedback (10 min) | 10 + share of the group session |
| Final examination | 8–10 min talk + about 5 min Q&A + scoring and written feedback (15–20 min) + moderation where needed | 30–40 |
| **Total per learner** | | **about 3.7–4.7 hours**, plus each learner's share of the W6 group session and facilitated workshops |

For a cohort of 12, that is roughly 45–55 instructor hours of individual review and observation across ten weeks, plus facilitated sessions. **No instructor capacity is assumed or claimed.** Recruiting instructors and scheduling them are external dependencies (§9).

### 4.4 Learner workflow

1. The learner submits an assignment. A clear label says whether it will be **reviewed by an instructor** or is **self-assessed**.
2. For checkpoints, the lesson can still be completed after submission, so the learner is not blocked. The status shows *Awaiting review* with a target response time (D-B2).
3. When feedback arrives, the learner sees it in the lesson and in a new **My feedback** page that collects all instructor feedback in date order. The page shows the latest **next action** at the top, so the learner always knows what to improve before the next performance.
4. *Needs revision:* the learner edits and resubmits. The previous version and its feedback stay visible.
5. Before each workshop, the workshop briefing shows the learner's open next actions from earlier feedback.

### 4.5 Notifications

- In-platform indicator on the dashboard (no external service needed).
- **Email notification** (“You have new feedback”, with no feedback content in the email) needs a production email provider configured. This is an external dependency.

---

## 5. Workstream C — Final keynote examination and rubric (proposal only)

### 5.1 Current published rubric (`src/content/curriculum.ts`, shown on `/methodology`)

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

Gaps against your decisions and the audit:

- There is no criterion for visual communication.
- Scientific accuracy and responsible interpretation are not visible; at most they fall under “Professional communication” at 5%.
- The opening and conclusion are not observed separately.
- “English fluency” rewards language for its own sake, which risks assessing English proficiency rather than speaking competence.
- Storytelling has its own 10% although it is one means of engagement among several, and its lessons (L13–L14) are not yet written.

### 5.2 Proposed rubric

| # | Criterion | Weight | Change from current |
|---|---|---|---|
| 1 | Structure, clarity and time | 10% | From “Structure and clarity” 20%: split three ways, into this criterion, criterion 2 and criterion 3 |
| 2 | Central message and scientific accuracy | 10% | New (from structure) |
| 3 | Opening and conclusion | 10% | New (from structure) |
| 4 | Voice, delivery and intelligibility | 15% | “Voice and delivery” 15% absorbs intelligibility. “English fluency” as a separate criterion is removed. |
| 5 | Stage presence and body language | 10% | “Body language” 10%, widened to presence, space and the environment |
| 6 | Audience engagement | 10% | From 15%; storytelling and clinical examples become part of it |
| 7 | **Visual communication and slide use** | 10% | **New** (Owner decision 4) |
| 8 | Responsible interpretation of evidence | 10% | New |
| 9 | Handling questions | 10% | Unchanged weight; descriptors now cover critical and out-of-scope questions |
| 10 | Professional communication | 5% | Unchanged weight; narrowed to register, courtesy, chairing conventions and confidentiality |
| | **Total** | **100%** | |

### 5.3 Rationale for each change

- **Splitting structure (20% → 10% + 10% + 10%).** One structure score hid three different skills, each taught in its own lesson:
  - the architecture of the talk, including time (L10, L17);
  - the message and its accuracy (L10, L06);
  - the opening and conclusion (L11).

  Separate scores make the feedback actionable. Structural skills together rise from 20% to 30%, reflecting that the examination is a complete presentation.
- **Removing English fluency and intelligibility as a separate 15%.** Intelligibility remains essential and becomes part of criterion 4, which is a **mandatory** criterion (§5.5). This reflects the Academy's principle that accent is never penalised. It also avoids scoring language twice, and keeps the examination about public speaking. Language errors count only where they impair understanding, the same way W1 treats them.
- **Audience engagement 15% → 10%, with storytelling folded in.** Stories are one engagement tool among others: relevance, examples, rhetorical questions, interaction, attention through the middle of the talk. A separate 10% for storytelling would reward one device whether or not it suits the talk, and its lessons are not yet written. Engagement remains assessed in its own right.
- **Adding visual communication (10%).** Owner decision 4, and an audit gap. Slides are taught in L12 and practised live from W2.
- **Adding responsible interpretation (10%).** The Academy's credibility depends on proportionate claims: association vs causation, relative vs absolute risk, limitations stated. It is taught in L03, L06, L10 and L16. It is a **mandatory** criterion.
- **Handling questions stays at 10%,** but with higher descriptors: critical and out-of-scope questions, diplomatic disagreement, uncertainty. The progressive Q&A plan (§6) prepares learners for it.
- **Professional communication stays at 5%,** narrowed to avoid overlap.

### 5.4 Observable descriptors (four levels)

Levels: **1 Beginning · 2 Developing · 3 Competent · 4 Distinguished**. A score is earned only for what is observed in the presentation and the Q&A.

| # | Criterion | Competent (level 3) — observable | Distinguished (level 4) adds | Developing (2) / Beginning (1) |
|---|---|---|---|---|
| 1 | Structure, clarity and time | Clear sequence of 2–4 parts; every part serves the message; transitions signposted; ends within 8:00–10:00 by cutting content, not speed | The structure feels inevitable; the time is used deliberately (for example, a planned pause before the conclusion) | 2: the sequence is mostly clear, but one part drifts, or the talk ends at 7:30–7:59 or 10:01–10:30. 1: no discernible structure, or outside 7:30–10:30. |
| 2 | Central message and scientific accuracy | One core message stated as a claim, repeated at key points; facts, numbers and terms correct; the listener can state the message afterwards | The message is memorable and precisely worded; complex content is simplified without distortion | 2: the message is implicit, or there is one factual or number error that is corrected. 1: no message, or uncorrected errors. |
| 3 | Opening and conclusion | Opening: relevance, gap, message, route within about 90 seconds, no apology. Conclusion: concluding signal, message restated, specific take-home, planned final sentence. | The opening device captures attention and is answered later; the final sentence is remembered | 2: some jobs missing. 1: an administrative opening, or the talk fades out or ends on “Any questions?” |
| 4 | Voice, delivery and intelligibility (**mandatory**) | Audible throughout; pace allows comprehension; key results framed by pauses; stress and intonation signal what matters; key terms and numbers recognised; accent not penalised | Purposeful vocal variety across the whole talk; no monotone | 2: understandable with effort in places. 1: key content not understood. |
| 5 | Stage presence and body language | Deliberate start; stable stance; eye contact with all sections or the lens; purposeful gestures; stillness on key points; manages lectern, microphone and clicker | Movement matches structure; composure under any disruption | 2: some distracting habits. 1: reads, faces the screen, or habits dominate. |
| 6 | Audience engagement | The relevance to this audience is explicit; at least one concrete example, case or story (fictional or composite, non-identifiable); attention renewed in the middle of the talk | The audience is visibly drawn in; the story or example carries the message | 2: engagement only at the start. 1: none; a monologue to the screen. |
| 7 | Visual communication and slide use (**new**) | Assertion headlines; one point per slide; data readable in seconds; the speaker looks, pauses and concludes; no reading from slides; accessible and confidential | Visuals make a complex finding immediately clear; slides and speech form one message | 2: some overcrowded or read slides. 1: slides replace the talk, or are unreadable. |
| 8 | Responsible interpretation of evidence (**mandatory**) | Claims match the study design (association vs causation); relative vs absolute measures stated correctly; at least one limitation stated; hedges and boosters match the evidence | Uncertainty is explained in a way that increases trust | 2: one overstatement, corrected under questioning. 1: causal or clinical claims the evidence does not support. |
| 9 | Handling questions | Listens fully; clarifies when needed; answers directly within about 60–90 seconds; acknowledges valid criticism; states uncertainty or the limits of expertise honestly; disagrees courteously with evidence; returns to the message | Turns a difficult question into a clearer message, with composure | 2: answers are long, indirect or defensive in places. 1: does not answer, guesses, or loses composure. |
| 10 | Professional communication | Register appropriate to the international audience; courteous to the chair and questioners; no identifiable patient data; acknowledges collaborators where appropriate | Models conference conventions naturally | 2: minor lapses. 1: unprofessional or a confidentiality breach (also triggers §5.5). |

### 5.5 Proposed minimum passing standard

- **Score.** Weighted score = Σ (weight × level ÷ 4). Competent on every criterion gives 75%.
- **Pass.** All of the following:
  - a weighted score of at least **65%**;
  - no criterion at level 1;
  - **level 3 or above on criteria 4 (intelligibility) and 8 (responsible interpretation)**.
- **Automatic Not yet passed:** a confidentiality breach (identifiable patient data), or a talk outside 7:00–11:00. This prevents a strong score elsewhere from compensating for a basic failure.
- **Distinction (optional; D-C3):** a weighted score of at least 90%, with no criterion below level 3.
- **Resit:** a new date. The instructor's feedback names the criteria to address; the learner may present the same or a revised talk.

Thresholds are proposals (D-C2). They should be checked against W6 dress-rehearsal results before the first cohort is examined.

### 5.6 Recording and confirming the result

1. **Format.**
   - The keynote is delivered live: in person, or in a video session with slides shown by screen sharing. Alternatively, the learner plays their own recording live.
   - These use the existing basis values `live_session` and `recording_shown_live`, so no upload is needed.
   - Q&A lasts about 5 minutes (§6.6) and is always live.
2. **During the talk,** the instructor uses an observer sheet with time-stamped notes per criterion.
3. **After the session,** the instructor enters a level for each of the 10 criteria, with **one written observation for each**, plus two strengths and two priorities for continued development. The **platform** calculates the weighted score and applies the pass rules, so no hand arithmetic is involved. The rules (mandatory criteria and automatic failures) are shown to the instructor before saving.
4. **Moderation.**
   - The Academic Director (or a second assessor) reviews every *Not yet passed* result, every result within 5 points of a threshold, and a sample of others (for example 1 in 5). This is a proposal (D-C4).
   - Results are released to the learner after moderation, or immediately where moderation is not required.
5. **Records.**
   - The assessment is a permanent, audited record: who assessed, when, on what basis, the levels and the comments.
   - The learner can see and export it.
   - Staff cannot assess themselves (as for W1).
   - The learner can request a review through an appeals process (a policy to be written; external or legal review may be needed).

**Not changed now:** the published rubric in `curriculum.ts` and on `/methodology`, its weights, and any database logic. After your approval, the rubric data and the public page are updated together.

---

## 6. Workstream D — Progressive Q&A training plan

All stages use existing slots. Difficulty rises along five dimensions:

- question type;
- the questioner's stance (curious → sceptical → hostile);
- the number of questions;
- unpredictability (chosen → random);
- the answer constraints (time limit, follow-up questions).

| Stage | Slot | What the learner does | Questions encountered | What is assessed | How difficulty increases |
|---|---|---|---|---|---|
| 0 (already exists) | L01, W1 | Clarify a fast question (L01 phrases); optional W1 stretch cards S1 and S2 | Clarification; optional methodological challenge | W1 criterion 6 (composure) | Baseline |
| 1 | **W2** (Week 4) | Answer two questions after the 5-minute talk, at most 60 s each; prepare three anticipated questions | **Accessible**: one understanding question (clarify or explain) and one relevance question (“so what?”, applicability). Friendly questioner, cards chosen by the questioner. | W2 criterion 7: understood, direct, honest, linked back. Logged for both performances. | First time questions come from another person; the learner prepared for them |
| 2 | **L17–L18** (Week 6, to be written) | Build a question map for the 10-minute talk: likely questions on methods, results, limitations and relevance, and **backup slides** | Self-generated | L17 checkpoint review includes the question map | Preparation moves from three questions to a systematic map |
| 3 | **W3** (Week 6) | Answer a moderated round after the 10-minute talk: **at least two** questions from role cards (chair, reviewer, sceptical peer), plus one follow-up | **Methods, results, limitations, clinical relevance** (for example: “How did you handle confounding?”, “Is the effect clinically meaningful?”). Professional, probing. One question touches the edge of the learner's data: **“I don't know — here is what we do know”** introduced. | W3 rubric Q&A criterion: accuracy, acknowledging limitations, honest uncertainty, concision under a chair's time control | Content questions on the weak points; one follow-up; a chair controls the time |
| 4 | **L20** (Week 7, to be written) | Learn and practise aloud the framework *listen – clarify – answer – bridge*; record 60-second answers to a question deck; buying thinking time in English | All types, one at a time | Quiz (knowledge) and self-assessed recorded answers | Explicit method after first experience (W2, W3) |
| 5 | **L21** (Week 7, to be written) | Practise **diplomatic disagreement**: acknowledge the valid part, hold the position with evidence, de-escalate; recorded answers to critical and hostile prompts | Critical, hostile, loaded, multi-part, a “statement not a question” | Self-assessed recordings with criteria; peer feedback if facilitated | Emotional pressure added |
| 6 | **L22** (Week 7, to be written) | Practise **acknowledging uncertainty** and **questions outside one's expertise**: say what is known, what is not, who would know, and offer to follow up; never guess | Out-of-scope (another specialty, policy, cost), speculative (“What would happen if…”), questions beyond the data | L22 assignment (self-assessed); prepares W4 | The hardest content type, explicitly named |
| 7 | **W4** (Week 7) | A rapid-fire round with **escalating** difficulty, cards drawn at random: at least six questions in about 10 minutes, after a short summary of their talk | Mixed and unpredictable: clarification → methodological → critical → hostile → out-of-scope → disagreement with a senior expert. At least one of each of the three named types: **outside expertise, diplomatic disagreement, uncertainty**. | W4 rubric: composure, accuracy, honesty about limits, diplomacy, concision; instructor feedback per answer type | Random order, escalating stance, no preparation for the specific card |
| 8 | **W5** (Week 8) | Interview-style questioning with bridging to key messages | Journalistic: simplifying, provocative, “yes or no?” | W5 rubric (bridging) | Different format; transfers the framework |
| 9 | **W6** (Week 9) | Dress rehearsal of the keynote followed by **two to three** questions from the instructor or group, in the style of the final | Expert, mixed | W6 feedback on the Q&A criterion of the final rubric | Final-format rehearsal |
| 10 | **Final examination** (Week 10) | Answer a **simulated expert Q&A** of about 5 minutes after the 8–10-minute keynote | **3–4 questions** (proposal): one on methods or results, one on limitations or interpretation, one critical or challenging, and one **outside the speaker's expertise or beyond the data**. Asked by the instructor (and a second questioner where available). | Final rubric criterion 9 (10%), plus criterion 8 if an answer overstates the evidence | Expert questioner; unknown questions; everything counts |

**Question banks needed:** W2 deck (accessible); W3 role cards (chair, reviewer, sceptic); L20–L22 practice decks; W4 escalating deck; final examination question guidance for examiners. Questions are adapted to each learner's talk; a deck supplies the type and stance, not fixed wording.

**Decision D-D1:** the number and mix of final-examination questions (proposal: 3–4 questions in about 5 minutes, including one out-of-scope question).

---

## 7. Recommended implementation sequence

| Step | Work | Type | Depends on |
|---|---|---|---|
| 0 | This plan and the five video-wording corrections | Planning and content (done) | — |
| 1 | Owner review of this plan; decisions in §10 | Decision | — |
| 2 | Final approval of L11 and L12 (v4) | Decision | — |
| 3 | **Feedback workflow, phase 1** (§8.1): lesson-checkpoint review, review history, My feedback page, clear self-assessed labels | Platform | Step 1 (D-B1, D-B2) |
| 4 | **W2 full content** to this blueprint, for your review: briefing, steps, rubric, deck, role cards, workbook, facilitator guide, practice talk | Content | Steps 1–2 |
| 5 | **Workshop engine generalisation** (§8.2) so that W2 runs on the platform; then W2 platform support (performance logs, listener check, question draw, timer) | Platform | Step 4 (W2 step design) |
| 6 | Testing: W2 end to end, feedback workflow, permissions, data export | Platform | Steps 3–5 |
| 7 | Approval of the final rubric (§5) → update the rubric data and `/methodology` together | Decision + small content and site change | Step 1 |
| 8 | Modules 5–8 content (L13–L22, W3, W4) using the Q&A progression (§6) and checkpoints (L16, L17) | Content | Steps 4–6 as the template |
| 9 | Modules 9–12 content (L23–L30, W5, W6), including L29 as the gating checkpoint | Content | Step 8 |
| 10 | **Final examination workflow** (§8.3) | Platform | Step 7 |
| 11 | Video production: lesson videos, W1 and W2 briefings, model performances (5-minute talk with questions; 10-minute talk; Q&A sequence) | External production | Content approved per item |
| 12 | Speaking Studio local-first version (approved earlier; separate stage) | Platform | Unchanged |

Steps 3 and 4 can run in parallel once you have decided on the plan.

---

## 8. Platform development requirements

**Nothing in this section is implemented.** “Exists” marks what is already built and tested.

### 8.1 Feedback workflow (lesson checkpoints)

| Requirement | Exists? | Notes |
|---|---|---|
| Submission of lesson assignments | **Exists** | `submit_assignment` |
| `status`, `feedback`, `reviewed_by`, `reviewed_at` columns | **Exist, unused** | Can carry the current state |
| Mark a lesson's assignment as an instructor checkpoint | No | Content flag in the assignment specification (for example `review: "instructor"`), included in the seed |
| Review history: every submission version and every review kept | No | A resubmission currently **overwrites** the body. Needs new tables, for example `assignment_versions` and `assignment_reviews` (version, reviewer, status, strengths, priorities, next action, created_at). The current columns stay as the latest-state summary. |
| Staff function to record a review | No | A security-definer function like `record_workshop_assessment`: assessor roles with MFA (aal2); no self-review; checkpoint lessons only; minimum lengths; logged with `log_event` |
| Review queue screen and review form | No | Reuse the patterns and gate of the workshop assessment screens |
| Learner feedback display, “My feedback” page, next action | No | `course.ts` already reads `feedback`; it needs the structured fields and history |
| Labels “Reviewed by an instructor” vs “Self-assessed” | No | Lesson player and completion panel |
| Resubmission after *Needs revision* | Partly | Resubmission works today; it needs versioning and must not hide earlier feedback |
| Dashboard indicator for new feedback | No | In-platform |
| Email notification | No | Needs a production email provider (§9) |
| Data export and deletion include the new tables | No | The existing priority-1 test enforces that every learner table is exported |
| Tests: RLS (learner sees only own reviews; staff need MFA), workflow, export | No | Extend the existing suites |

### 8.2 Workshop engine generalisation (required before W2 can run)

| Requirement | Exists? | Notes |
|---|---|---|
| Workshop steps with saved progress | **Exists for W1 only** | The `workshop_progress.step_key` check constraint lists W1's eight steps. It needs a migration to validate step keys against the workshop's own content definition. |
| Workshop completion rule | **Exists for W1 only** | `lesson_requirements` counts `round1`–`round3`. It must read the required steps from content. |
| Practice Rounds component | **Exists for W1 only** | `practice-rounds.tsx` and `lesson-tabs.tsx` hard-code W1's rounds. They need generalising to “performances” defined in content. |
| W2-specific features: 5-minute timer with part markers; listener-check form (five items); Q&A log for two questions; random question-card draw (independent route); storyboard, rehearsal log and question-sheet forms | No | New UI on the generalised engine |
| Instructor assessment with rubric read from content | **Exists** (`record_workshop_assessment`, staff screens) | Works for any workshop with a `rubric` and `competence` rule. W2 needs structured feedback fields (strengths, priorities, next action) in addition to the single comment. |
| Booking of live review sessions (independent route) | No | Not planned as a platform feature in phase 1. Scheduling is handled outside the platform at first (§9). |

### 8.3 Final examination

| Requirement | Exists? | Notes |
|---|---|---|
| Rubric data | **Exists (current 8 criteria)** | It changes only after your approval |
| Final assessment record with 10 criteria × 4 levels, per-criterion observation, weighted score, pass rules, moderation state | No | A new table and function. The three-level workshop table does not fit weighted four-level scoring. |
| Examination booking and L29 gating | No | — |
| Moderation queue (Academic Director) and result release | No | — |
| Learner result view and export; appeals reference | No | — |
| Certificate | No | Out of scope until the final examination workflow exists |

### 8.4 Permissions summary

- **Reviews and assessments:** assessor roles (`instructor`, `assessor`, `academic_director`, `academy_owner`), always with MFA, never for themselves.
- **Moderation:** `academic_director` (and `academy_owner`).
- **Learners:** read only their own submissions, reviews and assessments, and can export them.
- **Every write** goes through security-definer functions with `search_path=''` and is logged, as for the existing functions.

---

## 9. External dependencies and production requirements

| Dependency | Needed for | Status |
|---|---|---|
| **Instructors**: number, qualifications, availability, calibration training on the rubrics | All checkpoints, every workshop, the final examination, moderation | **Not in place.** No capacity is assumed. The workload estimate is in §4.3. |
| Facilitated-session logistics: groups, rooms or video sessions, timing | W1–W6 facilitated routes | Not in place |
| **Video-conferencing tool** with data-processing terms (screen sharing for slides shown live) | W2 independent route, live reviews, the final examination | Not selected |
| Scheduling of live sessions | Independent routes, final examination | Not in place (manual at first) |
| Production email provider | Feedback notifications | Not configured |
| **Video production** (Option A): lesson videos, W1 and W2 briefings, model 5-minute talk with two questions, model 10-minute talk, model Q&A sequence | Demonstration in every lesson and workshop | **Not produced** |
| Assessment policies: appeals, resits, moderation, record retention | Final examination; workshop Competent status | To be written; legal review may be needed |
| Academic review of the new rubrics and the question decks | W2–W6, final examination | Your review |

---

## 10. Decisions still requiring your approval

| ID | Decision | Proposal in this plan |
|---|---|---|
| **D-A1** | W2 length | Keep 120 minutes for a group of three, or extend to 150 minutes (four learners, fuller feedback) |
| **D-A2** | Independent route of W2 | A 30-minute live review with an instructor; is a full repeat required in that session? |
| **D-A3** | W2 Competent rule | Competent in 6 of 8 criteria, including core message (2) and time (6); no criterion at Beginning |
| **D-A4** | W2 blueprint as a whole | Approve before W2 is written in full (and after L11 and L12 are approved) |
| **D-B1** | Lesson checkpoints | L03, L10, L11, L16, L17, L29 (L09 and L12 removed from the audit's list; L10 added) |
| **D-B2** | Target time for instructor feedback | For example, within 5 working days, and before the next workshop |
| **D-B3** | Gating | Only L29 (approved plan) and W6 gate the final examination; no other review blocks progression |
| **D-B4** | Learner-facing status words | “Reviewed” / “Needs revision” / “Approved for examination” (L29); “Self-assessed” elsewhere |
| **D-C1** | Final rubric | The ten criteria and weights in §5.2 |
| **D-C2** | Pass standard | At least 65%; no level 1; level 3 or above on intelligibility (4) and responsible interpretation (8); automatic Not yet passed for a confidentiality breach or a talk outside 7:00–11:00 |
| **D-C3** | Distinction | Adopt “Passed with distinction” (at least 90%, nothing below level 3), or not |
| **D-C4** | Moderation | Second review of all fails, near-threshold results and a 1-in-5 sample |
| **D-D1** | Final-examination Q&A | About 5 minutes, 3–4 questions, including one outside the speaker's expertise or beyond the data |
| **D-D2** | Number of questions in W3 | At least two from role cards, plus one follow-up |
| **D-E1** | Rubric publication | When the rubric is approved, update `curriculum.ts` and `/methodology` together |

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

*End of plan. No further implementation begins until you have reviewed and approved this plan.*
