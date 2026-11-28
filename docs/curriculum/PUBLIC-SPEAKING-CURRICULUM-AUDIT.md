# Public Speaking Curriculum Audit — The Medical Speaking Academy

**Type:** read-only audit. No lesson, workshop, application code, quiz, assessment rule or database logic was changed. Nothing is marked as approved.
**Date:** 28 November 2026 · **Repository state audited:** commit `cf79542` (main).
**Audit question:** does the programme teach non-native English-speaking doctors to *become confident, effective public speakers* in international medical settings — not only to speak better English?

---

## 0. Scope, method and how to read this report

### 0.1 What was read

| Source | What it contains | Read in full? |
|---|---|---|
| `src/content/curriculum.ts` | The 12 modules: titles, summaries, outcomes, the 30 lesson and 6 workshop titles and one-sentence summaries, and the final rubric weights | Yes |
| `src/content/lessons/l01.ts` … `l12.ts` | Authored lessons: intro, objectives, sections with evidence/recommendation notes, examples, phrase bank, demonstration text, common mistakes, exercise, quiz, assignment with criteria | Yes (all twelve) |
| `src/content/workshops/w1.ts` | Authored Workshop I: briefing sections, model performances, eight steps, pressure cards, six-criterion rubric, completion rule, facilitator notes | Yes |
| `src/content/lessons.ts` | Which items are authored and which are `in_preparation` | Yes |
| Platform code | `src/app/(app)/…` pages, `src/components/course/*`, `src/lib/*-actions.ts`, migrations 0001–0006 | Relevant parts (recording, AI teachers, video, assessment, assignment review, completion rules) |
| `docs/product/INTERACTIVE_ROADMAP.md` | Status of the Speaking Studio, transcription, AI teachers, Simulation Centre | Yes |

### 0.2 What exists and what does not

- **Authored (13 of 36 items, 830 of 2,520 planned minutes, 33%):** L01–L12 and W1.
- **Outline only (23 of 36 items):** L13–L30 and W2–W6. For these, the **only** source is a title and a one-sentence summary in `curriculum.ts`, plus the module outcomes. In the platform they show the notice “Outline only”. Their teaching and practice **cannot be verified**. This report reads their summaries as *intentions*, not as coverage.
- **Approval status (as recorded in the project history; not changed here):**
  - approved: L01, L02, L03, L07, L08, L09, L10;
  - awaiting approval: L04, L05, L06 (revised, v3), L11, L12 (final review candidate v4), and W1.

### 0.3 The four levels used for every competency

| Level | Meaning in this audit | Evidence required |
|---|---|---|
| **E — Explained** | The concept is taught in a lesson section | Section text in the source |
| **D — Demonstrated** | The learner sees a concrete model | **Dw** = a written model (example, before/after text, annotated model performance). **Dv** = an instructor video. Every Dv in the programme is **described but not yet recorded**, so no learner can currently watch a model performance. |
| **P — Practised** | The learner actually performs the skill | **Pw** = written preparation only (a script, a plan, a list). **Ps** = spoken or physical performance done alone, usually recorded on the learner's own device and self-reviewed. **Pl** = performed for a live listener (peer or instructor), as in the facilitated W1. |
| **A — Assessed** | The learner receives meaningful feedback against criteria | **Aq** = a knowledge quiz scored by the platform (it tests understanding, not performance). **As** = structured self-assessment against criteria. **Ap** = peer feedback with a structured protocol. **Ai** = an instructor judges the *performance* against a rubric. |

**A critical platform finding affects every lesson's “A” column.** Lesson assignments are *submitted* and the lesson can then be completed. The database has `feedback` and `reviewed_by` columns, but the platform has **no instructor screen and no function to review a lesson assignment**. The only staff assessment function, `record_workshop_assessment`, accepts workshops only. As a result:

- every lesson assignment in L01–L12 currently receives no human feedback;
- each lesson's criteria (“What instructors look for”) describe an assessment that does not yet take place;
- the only performance-based instructor assessment in the authored programme is the W1 **Competent** status, which requires an instructor to observe Round 3 live.

**Status labels** (as requested): Fully covered and practised · Explained but insufficiently practised · Mentioned only · Not covered · Cannot be verified from the existing materials.

In this report, “Fully covered and practised” is used only where a skill is explained, demonstrated, performed (Ps or Pl), and assessed against performance criteria (Ai, or at least Ap or As with clear criteria).

---

## 1. Executive summary

1. **The design intent is right; the evidence is incomplete.** The 12-module outline describes a genuine public-speaking programme. It covers:
   - confidence, voice and presence, structure, storytelling, audience adaptation, data, conference formats, Q&A, rehearsal and a final keynote;
   - English language work concentrated in one module (Module 2), with intelligibility as the goal and accent never treated as one.

   Two-thirds of the programme, however, exists only as one-sentence outlines. That includes almost everything about Q&A, conference talks, time limits, audience adaptation and storytelling.

2. **What is authored is strong on explanation and preparation, weak on performance and feedback.**
   - L01–L12 explain the relevant skills accurately and give useful written models.
   - Most lessons ask for real spoken practice, usually recorded on the learner's own device: L03, L04, L05, L07, L08, L09, L10, L11 and L12.
   - But every lesson assignment is a **written plan or report**. None of them is reviewed by a person on the platform.
   - The quizzes test knowledge, not speaking.

3. **W1 is the only place where public speaking is practised to a premium standard.** It offers:
   - three recorded rounds of the same extract;
   - a listener comprehension check and peer roles;
   - realistic pressure cards;
   - a six-criterion rubric and instructor-confirmed Competent status.

   Its performance length is only 2–3 minutes, and its Competent status depends on a live instructor.

4. **No authored material yet teaches or practises Q&A** beyond two moments:
   - clarifying a fast question (L01);
   - two optional “stretch” pressure cards in W1.

   Handling critical, hostile and out-of-scope questions is planned for L20–L22, W3 and W4, but none of it exists yet.

5. **No authored material yet asks a learner to deliver a complete talk of any length.** The longest performance so far is the 2–3-minute W1 extract. Full-length delivery and work to a strict time limit appear only in outlines (L17, L18, W3, W6, L29–L30).

6. **Model presentations cannot be watched.** Every lesson and workshop video is described but not recorded, and no full-length model talk is planned anywhere. Five approved lessons (L01, L02, L03, L08, L09) describe their instructor video in the present tense (“The instructor video shows…”), although it does not exist. The lesson player correctly says that the video has not been recorded.

7. **The interactive layer described in the curriculum is not implemented.** That layer is the Speaking Studio, the six AI teachers and the Simulation Centre.
   - The Speaking Studio exists only as a preview page with non-functional recorder controls.
   - The AI teacher pages show “Opens in Stage 4”.
   - This is honestly labelled in the platform and the roadmap. It means that, today, all spoken practice and all feedback depend on the learner's own device, peers and instructors.

8. **Can the programme deliver its intended outcome?**
   - **As currently authored: no.** A learner who completed L01–L12 and W1 could prepare and open a talk well and deliver a short extract with control. They would not yet have delivered a full talk, managed a time limit across a whole talk, or handled expert questions.
   - **As designed in the outline: plausibly yes, for the 8–10-minute keynote with Q&A, provided that:**
     - L13–L30 and W2–W6 are written with *performed* practice, not only written tasks;
     - lesson assignments receive human feedback;
     - a graded sequence of full performances of increasing length is built in.
   - **A 15-minute keynote is not an outcome of the current design** (the final examination is 8–10 minutes).

---

## 2. Assessment of the 12 modules

| # | Module | Authored? | Public-speaking focus | Practice reality | Verdict |
|---|---|---|---|---|---|
| 1 | Confidence and Speaking Psychology (L01–L03) | Yes, approved | High: anxiety, reappraisal, routines, recovery, opening without apology, speaker identity, measured confidence | Mostly written reflection. Spoken: L02 opening rehearsed aloud (Ps, unrecorded), L03 baseline recording (Ps). No feedback. | Strong explanation; practice is light, and confidence is never tested under audience conditions until W1 |
| 2 | English Speaking Foundations (L04–L06) | Yes, awaiting approval | Supporting skill: intelligibility, word stress, spoken style and signposting. This is language work in service of speaking, not public speaking itself (L06 is partly structural). | Recordings in L04 and L05 (Ps), with a colleague as listener in L04 (Pl, informal). L06 is written conversion plus timing. | Appropriate and well bounded. Correctly treats accent as not the goal. It should not be counted as public-speaking competence. |
| 3 | Voice and Stage Presence (L07–L09, W1) | Yes (L07–L09 approved; W1 awaiting) | Core delivery: pace, pause, stress, numbers, projection, microphone, intonation, variety, stance, eye contact, gesture, space, online presence | Real recorded self-practice in all three lessons (Ps). W1 adds three performance rounds, a live listener, pressure cards and instructor-confirmed competence (Pl, Ai). | **The strongest module.** The only one in which public speaking is performed and assessed. |
| 4 | Presentation Architecture (L10–L12, W2) | L10–L12 yes (L10 approved; L11 and L12 awaiting); W2 outline | Core structure: core message, supporting points, openings, closings, signposting, slides, data, speaking from slides | Mainly written (message map, scripted opening and closing, slide redesign). Spoken: 30-second message (L10), opening and closing read and timed (L11), three slides presented and recorded (L12 phrase practice). | Excellent content. Performance is limited to fragments; W2 (outline) is where structure should be delivered aloud. |
| 5 | Medical Storytelling (L13–L14) | Outline | Narrative, case stories, ethics | Cannot be verified | Relevant; the outline has no practice or workshop |
| 6 | Explaining Complex Medicine (L15–L16) | Outline | Audience analysis, layering, data, risk, uncertainty | Cannot be verified | Essential to the goal (audience engagement, responsible evidence); the outline has no workshop |
| 7 | Medical Conference Mastery (L17–L19, W3) | Outline | Ten-minute research talk, time limits, oral abstracts, posters, panels, chairing, networking; W3 timed simulation with Q&A | Cannot be verified. The W3 outline promises a timed talk and a moderated question round with role cards. | **The pivotal module for the stated goal**, entirely unwritten |
| 8 | Difficult Questions (L20–L22, W4) | Outline | Q&A framework, hostile questions, uncertainty | Cannot be verified. The W4 outline promises escalating questions and structured feedback. | Essential; entirely unwritten. Q&A starts only in Week 7. |
| 9 | Media, Interviews and Podcasts (L23–L24, W5) | Outline | Public and media communication | Cannot be verified | Adjacent to conference speaking. Valuable, but not part of the core outcome. |
| 10 | Teaching, Leadership and Influence (L25–L26) | Outline | Interactive lecturing, persuasion, meetings | Cannot be verified | L25 is the only outlined place for audience-interaction techniques. L26 is adjacent. |
| 11 | Advanced Rehearsal and Performance (L27–L28, W6) | Outline | Deliberate rehearsal, online presenting, recovery, dress rehearsal with instructor | Cannot be verified | Essential for the final outcome; W6 is the only planned full-keynote rehearsal |
| 12 | Final Medical Keynote (L29–L30) | Outline | 8–10-minute keynote, simulated Q&A, human-reviewed final assessment against the published rubric | Cannot be verified. Rubric weights exist in `curriculum.ts`; no assessment workflow exists in the platform. | The right capstone; nothing implemented yet |

**Structural observations (no change recommended to the 12-module structure):**

- **Performance is back-loaded.**
  - The first complete talk of any length is planned for Week 6 (W3), and the first Q&A practice for Week 6–7.
  - Weeks 8–9 are spent on media (M9) and teaching/leadership (M10) before the final rehearsal.
  - So the learner meets their first expert-question round only about three weeks before the final examination.
- **Modules 5, 6 and 10 have no workshop.** That is acceptable only if their lessons contain performed practice.

---

## 3. Coverage matrix — public-speaking competencies

Notation: E/D/P/A levels as in §0.3; “—” means absent. Source locations refer to `src/content/lessons/lNN.ts` or `src/content/workshops/w1.ts`, by section heading or component.

### A. Public speaking and stage presence

| Competency | Where (module · item · location) | E | D | P | A | Status | What is missing | Recommended improvement |
|---|---|---|---|---|---|---|---|---|
| Entering the stage and opening confidently | M1 L02 “The first thirty seconds”, mistake “Starting to speak while walking to the lectern”; L01 “Opening without apology”; M3 L09 “Stance and the first five seconds”; W1 criterion 1, Rounds 1–3 | ✓ | Dw (L01, L02, L09 examples; W1 model performance 1); Dv not recorded | Ps (L02 aloud, L09 video audit); Pl (W1 facilitated) | Aq; As; Ai (W1 criterion 1) | **Fully covered and practised** (conditional on instructor availability for W1) | No physical *walk-on*: W1 extracts are recorded from a standing start | In W1 Round 1 (with its approval), and in W3/W6 when written, start the recording from off-camera: walk on, settle, first five seconds |
| Professional posture and body language | L09 “Stance…”, “Gestures that carry meaning”; W1 Station C, criterion 5 | ✓ | Dw; Dv not recorded | Ps (L09 two recordings watched without sound); Pl (W1) | Aq; As; Ai (W1 criterion 5, shared with voice) | **Fully covered and practised** (W1-dependent) | Criterion 5 combines voice and body, so body language is not assessed on its own | Keep it in W1. In the final rubric “Body language” is already a separate criterion (10%). |
| Eye contact with all parts of the audience | L09 “Eye contact in a room and through a lens” (sectioned gaze, lens online) | ✓ | Dw (webinar example) | Ps (L09 audit; but a phone camera has no audience to look at) | As; Ai (W1 criterion 5) | **Explained but insufficiently practised** | Sectioned eye contact cannot be practised meaningfully alone in front of a phone. Only the facilitated W1 (two listeners) offers real gaze targets. | Add a “three-target” drill to W2/W3 (three listeners or three marked points), and observe it explicitly in the W3 and final rubrics |
| Purposeful gestures and movement | L09 “Gestures that carry meaning”, “Space, lectern…”; L09 phrase practice pairs phrases with movements | ✓ | Dw (W1 model performance 3) | Ps (L09); Pl (W1 Station C) | As; Ai (W1 criterion 5) | **Fully covered and practised** (W1-dependent) | Movement across a stage is explained but not practised, because W1 is a fixed-camera format | Include “move on transitions, stand still on key points” in the W3 and W6 observation sheets when written |
| Microphone and the physical environment (lectern, clicker, pointer, screen, venue check) | L08 “Working with a microphone”; L09 “Space, lectern, slides and clicker”; L02 one-hour venue and technology check; W1 pressure cards P4 (microphone stops), P2 (slides fail) | ✓ | Dw (L08 “Turning away from the microphone”) | Pw (L08 voice plan venue check); Ps only via W1 cards, if drawn; no real microphone practice | Aq (L08 lectern-microphone quiz item) | **Explained but insufficiently practised** | No task requires using a microphone, a clicker or a pointer. W1 cards are random and optional (stretch cards). | Add a short technical rehearsal task to W3 (microphone, clicker, pointer, timer). Make the venue and technology check a required W6 step. A real microphone needs a live or facilitated session (instructor dependency). |
| Confident and credible stage presence | L01 S3 “Separating language accuracy from professional credibility”; L03 “What authority means…”, “Defining your professional voice”; L09; W1 | ✓ | Dw | Ps; Pl (W1) | As; Ai (W1, partial) | **Explained but insufficiently practised** | Presence is practised only in 2–3-minute extracts and never for a full talk or in front of an audience larger than two listeners | Build a performance ladder (§8, R2): 5-minute (W2/L18), 10-minute (W3), full keynote (W6, final), each observed |

### B. Voice and delivery

| Competency | Where | E | D | P | A | Status | What is missing | Recommended improvement |
|---|---|---|---|---|---|---|---|---|
| Voice projection | L08 “Breath support and projection”, “Voice care”; W1 Station B, card P7 | ✓ | Dw; Dv not recorded | Ps (L08 exercise: record from across the room); Pl (W1) | As; Ai (W1 criterion 5) | **Fully covered and practised** (W1-dependent) | Practised in a domestic room; never in a lecture theatre | Accept for an online programme. Note “room-size practice” as a facilitated or live-session option. |
| Pace and rhythm | L07 “Pace: how fast is too fast?”, “Thought groups…”; L05 “Rhythm: strong and weak syllables”; L06 (sentence length); W1 Station A, criterion 2 (mandatory) | ✓ | Dw (L07 before/after results sentence) | Ps (L07 timed readings with calculated rate; L05 recording); Pl (W1) | Aq; As; Ai (W1 criterion 2, mandatory) | **Fully covered and practised** | Pace is practised on 60–150-word passages and never across a full talk, where drift happens | Measure pace by section in W3 and the final keynote. The local-first Speaking Studio (approved, not built) could supply timing. |
| Intonation | L08 “Intonation: falls, rises…” | ✓ | Dw (example “Findings that sounded like questions”) | Ps (L08 exercise and phrase practice) | Aq; Ai (W1 criterion 3) | **Fully covered and practised** (W1-dependent) | — | — |
| Strategic pauses | L07 “Thought groups and the deliberate pause”; L02 “first thirty seconds” (marked pauses); L11 (pause before message); W1 criterion 2 | ✓ | Dw (W1 model performances 1 and 3) | Pw (marked scripts); Ps; Pl | Aq; As; Ai | **Fully covered and practised** | — | — |
| Emphasis and vocal variety | L07 “Stress…”; L08 “Vocal variety…”; W1 criterion 3 | ✓ | Dw; Dv not recorded (L08 three-way delivery) | Ps (L08 “one sentence, three deliveries”) | Aq; Ai (W1 criterion 3) | **Fully covered and practised** (W1-dependent) | — | — |
| Avoiding monotone delivery | L08 “Vocal variety” (reading as the cause of monotone) | ✓ | Dw | Ps | As; Ai (W1, partly) | **Explained but insufficiently practised** | Monotone is a whole-talk problem (fatigue, reading). It is practised only on one sentence (L08) and a 2–3-minute extract (W1). | Observe vocal variety over a full talk in W3 and the final keynote |
| Sounding natural and authoritative in English | L03 “The language of measured confidence” (boosters, hedges); L08 falls on findings; L04 clear speech; L06 spoken style; W1 principle “Natural over mechanical” | ✓ | Dw (L03 example, L06 model script) | Pw (L03, L06 scripts); Ps (L03 self-introduction recorded) | Aq; As | **Explained but insufficiently practised** | No feedback from a listener on how authoritative the speaker sounds. Assessed only incidentally in W1 (criteria 3 and 6). | Include “sounds certain where the evidence is strong, hedged where it is not” in the W3 and final rubric observations (the final rubric has “Professional communication”, 5%) |

### C. Audience engagement

| Competency | Where | E | D | P | A | Status | What is missing | Recommended improvement |
|---|---|---|---|---|---|---|---|---|
| Understanding the audience and its expectations | L10 “Building the message: four questions” (who is in the room, what they care about); L10 example “One message, two audiences”; L15 outline | ✓ | Dw | Pw (L10 exercise and message map) | Aq | **Explained but insufficiently practised** | Analysis is written only. The full treatment (L15) is outline. | When writing L15, require the learner to *deliver* one point to two different audiences |
| Capturing attention | L11 “The four jobs of an opening”, “Opening devices for medical audiences” | ✓ | Dw (L11 rewritten opening) | Pw (L11 scripted opening); Ps (read aloud and timed) | Aq; Ai (W1 criterion 1, for the opening only) | **Explained but insufficiently practised** | The opening is written and read aloud. Its effect on listeners is never tested. | In W2 (outline: “deliver the new opening and conclusion”), add a listener check: “What is the speaker's message? Did the opening make you want to hear more?” |
| Maintaining audience interest through a talk | L11 “Signposting” (audiences re-engage at signals); L06 “Signposting”; L08 “Vocal variety” | Partly | — | — | — | **Mentioned only** | No section on the middle of a talk (attention dips, re-engagement, rhetorical questions in the body, pacing variety, interaction). L25 (outline) addresses interaction only in a teaching context. | Add a section on “keeping attention between the opening and the close” to L17 (ten-minute talk) when written, rather than a new lesson |
| Making complex medical information understandable | L10 “Why experts struggle to simplify”, “Working memory sets the limits”; L06; L12 “Data that can be read in seconds”; L07 “Numbers and data”; L15–L16 outline | ✓ | Dw (L06 model script; L12 bullet-to-assertion example) | Pw; Ps (L06 script timed; L12 three slides presented) | Aq; Ai (W1 criterion 4: numbers and terms) | **Explained but insufficiently practised** | Comprehension by a non-specialist listener is tested only in W1, and only for one key message and its numbers | L15/L16: an outside-specialty listener check on an explanation (extend W1's comprehension-check method) |
| Stories, clinical examples and scientific narratives | L11 “Opening devices” (vignette, with confidentiality rules); L13–L14 outline | Partly | Dw (L11 vignette example) | Pw (L11 optional device) | Aq | **Mentioned only** (authored); outline promises more | Narrative structure, case stories and their delivery are outline only. The final rubric weights “Medical storytelling” at 10%. | Write L13–L14 with a performed 60–90-second case narrative, assessed by a listener. Consider a short storytelling task in W2 or W3 (no new workshop). |
| Adapting delivery to audiences and conference formats | L09 “Presence online and in hybrid sessions”; L10 two audiences; L11 “shorten for a five-minute slot”; L18, L19, L24, L28 outlines | Partly | Dw | Pw (L11 commentary on shortening) | — | **Explained but insufficiently practised** | No performed adaptation: the same content is never delivered in two formats or lengths | Add a “same message, two lengths” task (2-minute and 5-minute versions) to L18 when written |

### D. Presentation structure and storytelling

| Competency | Where | E | D | P | A | Status | What is missing | Recommended improvement |
|---|---|---|---|---|---|---|---|---|
| Building a coherent scientific presentation | L10 “Supporting points and the evidence for each”; L12 assignment (slide headlines that “tell the story”); L17 outline; W2 outline | ✓ | Dw | Pw (message map, headline list) | Aq | **Explained but insufficiently practised** | No complete presentation is built and delivered in the authored material | W2 (outline) should rebuild **and deliver** a whole short talk, not only its edges |
| Strong opening and memorable conclusion | L11 (four jobs, closings, scripting the edges); L01, L02 openings; W1 criterion 1 | ✓ | Dw (L11 examples); Dv not recorded | Pw (scripts); Ps (read aloud and timed) | Aq; Ai (opening only, W1) | **Explained but insufficiently practised** | The conclusion is never performed for a listener or assessed (W1 assesses the opening and the key result; the close is in the extract but has no criterion) | Assess the close explicitly in W2 and in the final rubric (“Structure and clarity”, 20%) |
| Clear central message | L10 (whole lesson); L11 (message in opening and close); W1 comprehension check | ✓ | Dw | Pw; Ps (30-second spoken test, recorded) | Aq; Ai (W1 criterion 2: listener reports the key message) | **Fully covered and practised** | — | — |
| Connecting evidence, interpretation and clinical relevance | L10 “Supporting points and the evidence for each” (problem → method → result → implication); L03 hedging; L06 accuracy rules (association vs causation) | ✓ | Dw (L06 corrected model script) | Pw | Aq | **Explained but insufficiently practised** | Interpretation and clinical relevance are written, never spoken or challenged | Link to Q&A: in W3/W4, use “So what does this mean for practice?” questions to test interpretation aloud |
| Managing transitions | L06 “Signposting”; L11 “Signposting: keeping the audience with you” | ✓ | Dw | Pw; Ps (L06 phrase practice: four signposts recorded) | Aq | **Explained but insufficiently practised** | Transitions are practised as isolated phrases, never inside a full talk | Observe transitions in W2 and W3 deliveries |
| Delivering within a strict time limit | L07 quiz (two-minute warning); L02 (rehearse with a timer); L11 (time the opening; shorten for five minutes); W1 card P1 (one minute left); L17, L18, W3 outlines | Partly | Dw (W1 model performance 1) | Ps (W1 P1 card, if drawn) | Aq | **Explained but insufficiently practised** | No full talk is ever delivered against a fixed limit, and timing of a whole talk is not practised | Make strict timing a required, assessed element of W3, and of the 5-minute performance in L18/W2 (§8, R2) |

### E. Visual communication

| Competency | Where | E | D | P | A | Status | What is missing | Recommended improvement |
|---|---|---|---|---|---|---|---|---|
| Designing effective scientific slides | L12 “One slide, one point: the assertion–evidence approach”, “Readable and accessible slides” | ✓ | Dw (L12 example “From bullet list to assertion and evidence”); Dv not recorded | Pw (redesign *described in words*; by design, no slide upload) | Aq | **Explained but insufficiently practised** | No actual slide is produced, seen or reviewed by anyone. The assignment asks for descriptions only, because uploads are not allowed. | Allow an optional review of slides shown live in W2 (shown, not uploaded), consistent with the privacy rules |
| Presenting data, graphs and tables | L12 “Data that can be read in seconds”; L07 “Numbers and data”, example “Guiding the eye on a graph”; W1 model performance 3 (look, pause, conclude); L16 outline | ✓ | Dw | Ps (L12 phrase practice: three slides presented and recorded) | Aq; Ai (W1 criterion 4 for numbers) | **Explained but insufficiently practised** | Presenting a graph is not observed or assessed (only numbers are, in W1) | Include a data slide in the W3 timed talk, assessed on look–pause–conclude |
| Avoiding overcrowded slides | L12 “What slides are for”, assignment (redesign two slides, check the set) | ✓ | Dw | Pw | Aq | **Explained but insufficiently practised** | As above | As above |
| Using visuals to support speech | L12 “Speaking from slides, not reading them”; L09 screen position | ✓ | Dw | Ps (L12 phrase practice) | Aq | **Explained but insufficiently practised** | Self-check only | Observe in W2/W3 |
| Presenting complex research clearly | L06, L10, L12; L16, L17 outlines | ✓ | Dw | Pw; Ps | Aq | **Explained but insufficiently practised** | Never performed as a whole | Addressed by the performance ladder (R2) |
| *Visual communication in the final rubric* | `curriculum.ts` rubric | — | — | — | — | **Not covered** (in assessment) | The final rubric (eight criteria) has no criterion for visual communication | Review the rubric weights before L29 is written (§8, R7). This is a decision for the Academy Owner. |

### F. Confidence and presentation anxiety

| Competency | Where | E | D | P | A | Status | What is missing | Recommended improvement |
|---|---|---|---|---|---|---|---|---|
| Managing stage fright | L01 (cognitive load, triggers); L02 “What your body is doing…”, “Reappraisal”, “Slow breathing” | ✓ | Dw; Dv not recorded (breathing demonstration) | Pw (trigger map); Ps (breathing, routine tried in one low-stakes situation) | Aq | **Explained but insufficiently practised** | Anxiety is never practised under audience pressure until W1 Round 3. No follow-up shows whether the routine works over time. | Ask learners to use their L02 routine before every W1–W6 performance and note one line in the round log (W1 already has logs) |
| Mental preparation before speaking | L02 “A pre-speaking routine: the day, the hour, the minute”, assignment | ✓ | Dw | Pw + one real trial (assignment) | As (written reflection) | **Explained but insufficiently practised** | As above | As above. Make the routine a W6 dress-rehearsal step. |
| Recovering after mistakes | L01 (grammar slips, lost words); L02 “When your mind goes blank” (three-step recovery); W1 Station C, cards P5 and P6, criterion 6 | ✓ | Dw (L02 example; W1 model performance 2) | Ps; Pl (W1 Round 3) | Aq; Ai (W1 criterion 6) | **Fully covered and practised** (W1-dependent) | — | — |
| Handling unexpected interruptions | W1 pressure cards P1–P8 (time signal, slides fail, number queried, microphone, late arrivals, lost place, “speak up”, frozen camera) | ✓ | Dw (W1 model performances 1 and 2) | Ps / Pl (one random card per Round 3, repeatable) | Ai (W1 criterion 6) | **Fully covered and practised** (W1-dependent) | Each learner meets one card per attempt. Pressure cards can be declined and replaced by a written plan (an accessibility choice; appropriate). | Reuse the card method in W3 (chair interventions) and W6 |
| Managing difficult moments without losing composure | W1 criterion 6; L01 example (fast senior question); W1 stretch cards S1 and S2; L21 outline | ✓ | Dw | Ps / Pl (stretch cards optional) | Ai (W1) | **Explained but insufficiently practised** | Hostile and critical moments are optional in W1 and otherwise outline only | Covered by the Q&A thread (R3) |
| Confidence when speaking in a second language | L01 (whole lesson); L03 “Strengths you already have”; L04 (intelligibility, not accent) | ✓ | Dw | Pw (speaking profile, development plan) | As | **Explained but insufficiently practised** | Self-reported only. There is no measurement of confidence change (L01 says the profile is revisited in Module 12, which is outline). | Ensure L30 revisits the L01 profile and the L03 baseline recording, as promised |

### G. Questions and answers

| Competency | Where | E | D | P | A | Status | What is missing | Recommended improvement |
|---|---|---|---|---|---|---|---|---|
| Understanding difficult questions (clarifying) | L01 phrase bank and example “A fast question from a senior native speaker”; L01 quiz item 5; W1 card P3 | ✓ | Dw | Pw (L01 phrase chosen); Ps (P3, if drawn) | Aq | **Explained but insufficiently practised** | Only clarification of a misheard question; never practised with a live questioner | L20 (outline) with a question deck; W3 and W4 |
| Answering clearly and concisely | L20 outline (“Listen, clarify, answer, bridge”) | — | — | — | — | **Cannot be verified** (outline only) | No authored content | Write L20 with performed answers (30–60 seconds each) against a short rubric |
| Challenging or critical questions | W1 stretch cards S1 (“single-centre observational study?”), S2 (“too good to be true”); L21 outline | Minimal | Dw (recovery text on the card) | Ps (optional) | Ai (only through W1 criterion 6) | **Mentioned only** | Optional, one card, no framework taught | L21 and W4 (outline) |
| Responding diplomatically to disagreement | L21 outline | — | — | — | — | **Cannot be verified** | — | L21: diplomatic language plus performed responses |
| Admitting uncertainty professionally | L03 “The language of measured confidence”, limitation quiz item; L22 outline | Partly (in presentations, not in answers) | Dw (L03) | Pw | Aq | **Mentioned only** (for Q&A) | Saying “I don't know” in an answer is not taught in the authored material | L22 (outline), with a performed answer |
| Questions outside one's expertise | Not found in any authored item or outline summary | — | — | — | — | **Not covered** | Not even named in L20–L22 summaries | Add explicitly to L22 when written (no new lesson) |
| Hostile or unexpected audience interactions | W1 cards P5 (noisy late arrivals) and S2; L21, W4 outlines | Minimal | Dw | Ps (optional) | — | **Mentioned only** | — | L21 and W4 |
| *Q&A practice before the final examination* | W3 (Week 6) and W4 (Week 7) outlines; L30 simulated Q&A; final rubric “Handling questions” 10% | — | — | — | — | **Cannot be verified** | Q&A begins only in Week 6–7; nothing earlier | Add a short Q&A tail (two questions) to every performance from W2 onwards (R3) |

### H. Scientific and medical conference communication

| Competency | Where | E | D | P | A | Status | What is missing | Recommended improvement |
|---|---|---|---|---|---|---|---|---|
| Presenting original research | L06 (abstract to spoken script); L10–L12 (message, structure, slides); L17 outline | ✓ (parts) | Dw (L06 model answer) | Pw; Ps (L06 script timed) | Aq | **Explained but insufficiently practised** | No research talk is delivered | L17 and W3 (outline) |
| Methods, results and limitations, accurately | L03 hedging and limitations; L06 accuracy rules (design, association, relative measures); L07 numbers; L12 data; L16 outline | ✓ | Dw | Pw | Aq | **Explained but insufficiently practised** | Limitations are never delivered aloud or challenged | L16 and W3: present the limitation slide aloud; reviewer role card challenges it |
| Avoiding exaggerated claims | L03 “measured confidence” (“this proves” vs “our data suggest”); L06 (observational ≠ causal); L10 (verb matches the strength of evidence) | ✓ | Dw | Pw | Aq | **Explained but insufficiently practised** | Written only | Add a criterion on proportionate claims to the W3 and final assessment |
| Presenting evidence responsibly (confidentiality, consent, data) | L11 vignette rules; L12 confidentiality and image permissions; L04 transcription privacy; W1 privacy section; L14 outline | ✓ | Dw | Pw (checks) | Aq | **Explained but insufficiently practised** (appropriately written) | — | Adequate for its purpose |
| Conference talks, keynotes and oral abstracts | L18 (two-minute pitch, five-minute oral), L17 (ten-minute talk), W3, L29–L30 outlines | — | — | — | — | **Cannot be verified** | The formats are named but not written | See R2 |
| Communicating with international colleagues and experts | L01 (international audiences); L04 (intelligibility for international listeners); L19 (panels, chairing, networking) outline | ✓ (language side) | Dw | Ps | Aq | **Explained but insufficiently practised** | Informal expert conversation and chairing are outline only | L19 (outline) |

### Coverage at a glance

Counted over the 51 rows of the matrix above. This includes two rows about assessment and timing, not skills: visual communication in the final rubric, and Q&A practice before the final examination.

| Status | Count | Notes |
|---|---|---|
| Fully covered and practised | 11 (22%) | All rely on W1 for performance assessment, so they depend on an instructor observing Round 3 live |
| Explained but insufficiently practised | 29 (57%) | Mostly practised in writing or in self-recorded fragments, and assessed only by quiz |
| Mentioned only | 5 (10%) | Maintaining interest; stories and narratives; critical questions; admitting uncertainty in answers; hostile interactions |
| Not covered | 2 (4%) | Questions outside one's expertise; visual communication in the final rubric |
| Cannot be verified | 4 (8%) | Answering concisely; disagreement; conference formats; Q&A practice before the final — all outline only |

---

## 4. Detailed review of all 30 lessons and 6 workshops

### 4.1 Authored items (13)

**L01 — The Psychology of Speaking in a Second Language** (M1, 60 min, approved)
- **Public-speaking content:**
  - cognitive load in a second language;
  - accent, comprehensibility and intelligibility;
  - accuracy vs credibility (triage of what must be exact);
  - personal triggers;
  - opening without apology (context, purpose, route).
- **Demonstrated:**
  - three written examples (two openings; losing a word; a fast senior question);
  - the video is described in the present tense but has **not been recorded**.
- **Practised:** written trigger map; three phrases chosen and rehearsed aloud (unobserved).
- **Assessed:** quiz (knowledge, 3 scenario items); written speaking profile, not reviewed on the platform.
- **Verdict:** essential foundation, explanation-led. Its opening skill is later performed in W1 (criterion 1).

**L02 — From Nervous Energy to Focused Presence** (M1, 60 min, approved)
- **Content:**
  - arousal;
  - reappraisal;
  - slow breathing;
  - a pre-speaking routine (day, hour, minute, including a technology check);
  - the first thirty seconds (≤70 words, marked pauses);
  - recovery when the mind goes blank.
- **Demonstrated:** three written examples; video in the present tense, **not recorded**.
- **Practised:** opening written and rehearsed aloud five times (twice standing); routine tried once in a low-stakes situation.
- **Assessed:** quiz; written routine and reflection, not reviewed.
- **Verdict:** strong. The opening and the recovery are later tested under pressure in W1.

**L03 — Building a Speaker Identity** (M1, 55 min, approved)
- **Content:**
  - credibility, logic and connection;
  - existing strengths;
  - three-word professional voice;
  - measured confidence (boosters and hedges);
  - observable goals with if–then plans;
  - a baseline recording.
- **Demonstrated:** written examples; video in the present tense, **not recorded**.
- **Practised:** a two-minute baseline recording, self-reviewed (Ps).
- **Assessed:** quiz; written development plan, not reviewed.
- **Note:** S6 refers to the Speaking Studio “in a later stage”. That wording is awaiting your confirmation (A1–A3).
- **Verdict:** valuable for credibility and responsible claims. The baseline recording is the programme's first performance evidence.

**L04 — Intelligibility Before Accent** (M2, 60 min, revised, awaiting approval)
- **Content:** intelligibility as the goal; functional load; three priorities (endings, word stress, phrase stress); clear speech; listener adaptation; personal risk list.
- **Practised:** two-minute recording with a colleague or a transcript (Ps, with an informal listener).
- **Assessed:** quiz; written intelligibility plan, not reviewed.
- **Verdict:** a supporting language skill directly relevant to being understood. It is not public-speaking competence in itself. It is well bounded.

**L05 — Stress, Rhythm and Medical Terminology** (M2, 65 min, awaiting approval)
- **Content:** suffix stress patterns, stress-shifting families, compounds, rhythm and weak forms, a terminology list.
- **Practised:** a recorded extract containing eight list terms (Ps).
- **Assessed:** quiz; written self-assessment, not reviewed.
- **Verdict:** language support. Its public-speaking value is in key-term recognition, which W1 criterion 4 assesses.

**L06 — Spoken English for Presenters** (M2, 60 min, awaiting approval)
- **Content:** written vs spoken style; sentence length and information order; verbs and the active voice; signposting; repetition, acronyms and contractions; abstract to spoken script; accuracy safeguards.
- **Practised:** written conversion; the script is read aloud and timed (Ps).
- **Assessed:** quiz; written assignment, not reviewed.
- **Verdict:** a bridge between language and structure. Its signposting overlaps usefully with L11. It is the only authored lesson that turns research findings into speech, and so it matters for competency H.

**L07 — Pace, Pause and Emphasis** (M3, 60 min, approved)
- **Content:** a pace range (as guidance, not a target); thought groups; deliberate pauses; fillers in context; sentence and contrastive stress; numbers; a marked script.
- **Demonstrated:** three written examples. The lesson honestly says that the sample video shows only player features.
- **Practised:** a marked passage read twice, timed, with the rate calculated (Ps).
- **Assessed:** quiz (including a two-minute-warning scenario); written report, not reviewed.
- **Verdict:** core delivery skill, well practised alone. Assessed in W1.

**L08 — Voice Projection and Vocal Variety** (M3, 60 min, approved)
- **Content:** projection with breath support; microphone types and technique; intonation; vocal variety; voice care and a warm-up.
- **Demonstrated:** written examples; video in the present tense, **not recorded**.
- **Practised:** “one sentence, three deliveries”, plus a recording from across the room (Ps).
- **Assessed:** quiz; written voice plan, not reviewed.
- **Verdict:** core skill, well designed. Microphone use is explained but never performed.

**L09 — Body Language and Presence** (M3, 55 min, approved)
- **Content:** what audiences infer (with the myths corrected); stance and the first five seconds; sectioned eye contact and the lens; gestures; space, lectern, screen, pointer and clicker; online and hybrid presence.
- **Demonstrated:** written examples; video in the present tense, **not recorded**.
- **Practised:** a video audit, two recordings watched without sound (Ps). This is the best-designed self-practice in the lessons.
- **Assessed:** quiz; written presence plan, not reviewed.
- **Verdict:** core skill. Eye contact with real people requires the facilitated W1 or later live sessions.

**W1 — Voice and Presence Lab** (M3, 120 min, awaiting approval)
- **Content:** a briefing on the method, assessment principles, privacy, adjustments and safe pressure.
- **Demonstrated:** three annotated written model performances. The videos have **not been recorded**, and the workshop says so explicitly.
- **Practised:**
  - three recordings of the same 2–3-minute extract and three stations (pace and numbers; voice; presence and recovery);
  - a random pressure card from ten in Round 3;
  - a listener comprehension check every round;
  - peer roles in the facilitated version (Pl).
- **Assessed:**
  - readiness quiz;
  - self-assessment against six criteria every round;
  - peer feedback with a phrase protocol;
  - written Final Task;
  - **instructor-confirmed Competent status** after observing Round 3 live (Ai). This status is implemented and tested on the platform.
- **Verdict:** the programme's model of practice. Its limits:
  - the performance is short (2–3 minutes);
  - Q&A is optional (stretch cards S1 and S2);
  - the independent version has no peer;
  - Competent depends on instructor availability.

**L10 — The Core Message** (M4, 60 min, approved)
- **Content:** the curse of knowledge; topic vs message; working-memory limits; four questions about the audience; supporting points and evidence; the thirty-second test.
- **Practised:** a written message map; the 30-second message spoken and recorded (Ps).
- **Assessed:** quiz; written message map, not reviewed.
- **Verdict:** excellent. Directly serves audience understanding and structure.

**L11 — Openings and Closings That Work** (M4, 60 min, awaiting approval)
- **Content:** primacy and recency, honestly qualified; the four jobs of an opening; opening devices, with confidentiality rules; signposting; closings and calls to action; scripting the edges.
- **Practised:** opening and closing written, read aloud and timed (Ps).
- **Assessed:** quiz; written script and commentary, not reviewed.
- **Verdict:** excellent content. The delivery of the opening and close is not observed until W2 (outline).

**L12 — Slides as Visual Support** (M4, 55 min, awaiting approval)
- **Content:** redundancy; assertion–evidence; data that can be read in seconds; readable and accessible slides; speaking from slides (look, pause, conclude).
- **Practised:** slide redesign described in words (no uploads, by design); three slides presented and recorded in phrase practice (Ps).
- **Assessed:** quiz; written review, not reviewed.
- **Verdict:** strong content, but no slide is ever seen by anyone. It needs a “shown live, not uploaded” review route.

### 4.2 Outline-only items (23): cannot be verified from the existing materials

| Item | Title (as in `curriculum.ts`) | Competencies the summary promises | Practice the summary promises | Audit note |
|---|---|---|---|---|
| W2 | Structure Clinic | D, C | Rebuild a talk; **deliver** the new opening and conclusion; peer role cards; instructor feedback | First chance to observe structure. Should deliver a full short talk, not only its edges (R2). |
| L13 | Why Stories Work in Medicine | C, D | — | Needs performed practice |
| L14 | Ethical Case Narratives | C, H | — | Ethics is well prepared by L11 and L12 |
| L15 | Knowing Your Audience | C | — | Central to engagement |
| L16 | Explaining Data, Risk and Uncertainty | C, E, H | — | Absolute vs relative risk is named. L06 already introduced the principle. |
| L17 | The Ten-Minute Research Talk | D, H | “structuring and timing” | Pivotal for the outcome; should include maintaining attention (R4) |
| L18 | Posters, Abstracts and Short Orals | H, D | Two-minute pitch; five-minute oral | The natural home of the 5-minute performance |
| L19 | Panels, Chairing and Networking | H | — | Adjacent but relevant |
| W3 | Conference Simulation | A–H | **Timed talk; moderated Q&A; chair, reviewer and sceptic role cards**; intermediate practical assessment | The first planned full performance with Q&A |
| L20 | A Framework for Answering Questions | G | — | Q&A starts here (Week 7) |
| L21 | Challenging and Hostile Questions | G | — | — |
| L22 | Uncertainty and the Limits of Evidence | G, H | — | Should add “questions outside your expertise” |
| W4 | Unexpected Questions | G | Rapid-fire escalating questions; structured feedback | — |
| L23 | Key Messages and Media Preparation | C | — | Adjacent to the core outcome |
| L24 | Interviews, Podcasts and Video | C | — | Adjacent |
| W5 | Media Interview Simulation | G (bridging) | Mock interview recorded on own device | Adjacent; its bridging practice also serves Q&A |
| L25 | Teaching and Interactive Lecturing | C | Engagement techniques | The only outlined place for audience interaction |
| L26 | Leadership Communication and Persuasion | — | — | Outside the core conference outcome |
| L27 | Deliberate Rehearsal | A, B, F | Segmenting, recording, reviewing | Essential before the final |
| L28 | Online Presenting and Recovery Skills | A, F | — | Partly covered already by L09 and W1 |
| W6 | Group Coaching and Dress Rehearsal | All | Live session with an instructor; full keynote rehearsal | The only full rehearsal with an instructor |
| L29 | Preparing Your Final Keynote | D | Rubric; preparation plan | — |
| L30 | Delivery, Questions and Reflection | G, F | Simulated Q&A; continued development | Should close the L01/L03 baseline loop |

---

## 5. Missing or insufficiently practised skills

### 5.1 Missing (not covered, or mentioned only, in authored material)

1. **Q&A as a skill.** There is no framework and no practice in answering, handling critical or hostile questions, disagreement, uncertainty in answers or **questions outside one's expertise**. The last of these is absent even from the outlines.
2. **Delivering a complete presentation.** No talk longer than 2–3 minutes is performed anywhere in the authored programme.
3. **Whole-talk time management.** Timing is practised only for openings, single passages and a one-minute card.
4. **Maintaining attention through the middle of a talk.**
5. **Storytelling and narrative delivery.** It is outline only, yet weighted 10% in the final rubric.
6. **Physical stage practice:** walking on, moving across a stage, and real microphone, clicker and pointer use.
7. **Visual communication in the final assessment.** The rubric has no slide or visual criterion.
8. **Watching model presentations.** No video exists, and no full-length model talk is planned.

### 5.2 Explained but insufficiently practised

These skills are explained, and usually self-practised in short form, but they are not performed for listeners or given feedback:

- eye contact with real audiences;
- microphone technique;
- avoiding monotone over a full talk;
- sounding authoritative;
- audience analysis;
- capturing attention (the opening is never tested on listeners);
- making complex information understandable to non-specialists;
- adapting to formats and lengths;
- coherent structure, transitions and the conclusion;
- slide design and data presentation (no slide is ever seen by a reviewer);
- anxiety management over time;
- confidence in a second language (self-reported only);
- presenting limitations and proportionate claims aloud;
- presenting original research.

### 5.3 The systemic gap behind most of these

- **Feedback.** Lesson assignments are never reviewed (§0.3), and the lessons offer no performance feedback route.
- **Practice format.** Self-practice on the learner's own device is valuable, but nothing outside W1 brings a listener, a rubric and a repeat after feedback together.

---

## 6. The practical learner experience

| Opportunity | In the curriculum (content) | Actually implemented in the platform today | Depends on external production or configuration |
|---|---|---|---|
| **Record themselves presenting** | Yes, often (L03, L04, L05, L07, L08, L09, L10, L12, W1). Always on the learner's own device. | **No recording in the platform.** The Speaking Studio is a preview page; its recorder controls are presentational (“MediaRecorder logic is wired in Milestone 4”). Learners type what they observed. | Speaking Studio local-first version: approved, not built. Upload or analysis: needs a consent process, DPIA and processors (roadmap). |
| **Watch model presentations** | Planned videos for every lesson and W1, described in demonstration text. W1 has annotated written model performances. | **No instructor video exists.** The player correctly shows “not been recorded yet”. Five approved lessons describe the video in the present tense. | Video Option A: the complete package to be produced before the pilot (decided; not produced). No full-length model talk is in the plan. |
| **Practise in realistic conference scenarios** | W1 pressure cards (realistic disruptions). W3, W4 and W5 simulations (outline). | W1 Practice Rounds are implemented: save, pause and resume, random pressure card between 45 and 90 seconds, round logs. W3–W5 do not exist. | Facilitated versions need instructors and groups. AI simulations (Simulation Centre) need a language-model provider and compliance work. |
| **Deliver under time constraints** | W1 card P1; L11 timing; L17, L18, W3 (outline) | W1 round logs record durations | — |
| **Receive structured feedback** | W1: self-rubric, peer protocol, instructor Competent. Lessons: criteria written “for instructors”. | **Only W1** has an instructor workflow (staff assessment screen; MFA; audited; tested). **Lesson assignments have no review workflow**; the `feedback` column is never written by the application. | Instructor capacity and scheduling (live observation of Round 3). AI feedback: Stage 4 dependencies. |
| **Repeat after feedback** | W1: repeat Round 3 with a new card until Competent | Implemented for W1 (rounds can be repeated) | — |
| **Practise difficult Q&A** | W1 stretch cards S1 and S2 (optional). L20–L22, W3, W4 (outline). | Stretch cards only | AI Conference Audience (planned) has the same dependencies as the AI teachers |
| **Final presentation demonstrating real ability** | L29–L30 outline: 8–10-minute keynote with simulated Q&A; published weighted rubric (`curriculum.ts`); human review | **Not implemented.** No submission, observation or final-assessment function exists. The rubric weights exist as data only. | Instructors; a decision on how the keynote is observed (live, or a recording shown live, consistent with the no-upload rule) |
| **AI teachers** | Every lesson names an AI teacher; the methodology page describes AI practice | Profile pages exist; “Conversation — Opens in Stage 4” | Language-model provider, cost budget, DPIA, AI Act classification, transparency notices |

**Overall:** the learner experience today is *read, prepare in writing, practise alone, self-assess*, with one high-quality exception (W1). The programme is not yet a coached speaking experience. That depends on instructor feedback being implemented for lessons, the video package being produced, and W2–W6 being written as performance workshops.

---

## 7. Final presentation and Q&A readiness

| Target outcome | Supported by authored teaching? | Supported by authored practice? | Planned in the outline? | Verdict |
|---|---|---|---|---|
| **5-minute scientific oral presentation** | Largely: message (L10), opening and close (L11), slides (L12), spoken style (L06), delivery (L07–L09) | Partially: fragments and a 2–3-minute extract (W1); no complete 5-minute delivery | Yes: L18 (five-minute oral abstract); W2 delivers an opening and conclusion | **Not yet supported.** It becomes realistic if L18 or W2 includes a complete, timed, observed 5-minute delivery. |
| **10-minute conference presentation** | Partially: structure and delivery foundations; nothing on ten-minute research-talk architecture | No | Yes: L17 and W3 (timed simulation with Q&A, intermediate assessment) | **Not supported** by authored material. Realistic as designed, if W3 is written as the outline promises. |
| **15-minute keynote-style presentation** | No | No | **No.** The final examination is 8–10 minutes, and nothing in the outline addresses 15 minutes. | **Not an outcome of the current design.** Decide whether to keep 8–10 minutes as the stated outcome and offer 15 minutes as an optional extension (R8). |
| **Professional Q&A after a scientific talk** | Minimal (L01 clarification) | Minimal (optional W1 stretch cards) | Yes: L20–L22, W3, W4, L30; rubric “Handling questions” 10% | **Not supported** by authored material. Realistic as designed only if Q&A practice begins earlier and recurs (R3). |

---

## 8. Prioritised recommendations

These recommendations improve existing items and the lessons still to be written. **None requires a new lesson or a change to the 12-module structure.** None changes approved content without your separate approval.

### Priority 1 — needed for the stated outcome

- **R1. Give lesson assignments real feedback (platform).**
  - Implement an instructor review of lesson assignments: feedback text, `approved` or `needs_revision`, audit log. The existing columns and status values already support it.
  - Decide whether every assignment is reviewed or only selected **performance checkpoints**. A recommendation follows from the R2 performance ladder: L03, L09, L11 and L12, plus every workshop.
  - Until then, stop describing lesson criteria to learners as instructor assessment, or label them as self-check criteria.
  - *Platform work. Needs instructor capacity.*
- **R2. Build a performance ladder of complete, timed, observed talks** into items that already exist in the outline:
  - 2–3-minute extract (W1, exists);
  - **5-minute complete talk** (W2 or L18);
  - **10-minute research talk** (W3);
  - **full keynote rehearsal** (W6);
  - **8–10-minute final keynote with Q&A** (L29–L30).

  Each rung should:
  - be delivered once, receive feedback against a short rubric and be repeated once;
  - follow the W1 pattern (first take measured, a listener comprehension check, a structured log).

  *Content, when W2–W6 are written.*
- **R3. Start a Q&A thread at W2, not W3.**
  - From W2 onwards, end every performance with two short questions from a role card (clarification, method, “so what?”). Escalate in W3 and W4.
  - Write L20–L22 with performed answers against a short Q&A rubric.
  - Add **questions outside one's expertise** to L22.
  - *Content.*
- **R4. Teach attention across the whole talk.**
  - Add to L17 (when written) a section on keeping the audience between the opening and the close: re-engagement points, signposted summaries, variation, a rhetorical question in the body, and planned interaction where the format allows.
  - Observe it in W3.
  - *Content; no new lesson.*

### Priority 2 — premium quality and credibility

- **R5. Model performances that can actually be watched.**
  - Add to the video package (Option A) three **full-length annotated model performances**:
    - a 5-minute oral abstract;
    - a 10-minute research talk;
    - a 5-minute Q&A sequence, including a critical and an out-of-scope question.
  - Keep the lesson demonstrations short.
  - *External production. Do not represent them as available until recorded.*
- **R6. Correct the present-tense video descriptions in L01, L02, L03, L08 and L09.** They should read “will show”, as L04–L07 and L10–L12 do, so that no unproduced video is represented as existing. These lessons are approved, so this needs your explicit approval as a wording-only change. *Content (wording only).*
- **R7. Review the final rubric before L29 is written.**
  - The eight weighted criteria have no criterion for visual communication.
  - They have only 5% for professional communication, where responsible, proportionate claims would sit.
  - Consider either folding slides into “Structure and clarity” explicitly, or rebalancing.
  - Make the close and the time limit explicit observables.
  - *Decision for the Academy Owner; the rubric is published.*
- **R8. State the outcome precisely.** The programme prepares learners for an **8–10-minute keynote with Q&A**. If a 15-minute keynote is a goal, offer it as an optional W6 or L29 extension (a longer dress rehearsal), not as a new lesson. *Decision.*

### Priority 3 — practice realism

- **R9. Stage-craft and technical rehearsal.** In W3 and W6, add a short required technical rehearsal: microphone, clicker, pointer, timer and a walk-on start. Practise sectioned eye contact with three listeners or three marked points. *Content; real equipment needs facilitated or live sessions.*
- **R10. Slides reviewed without uploads.** Allow slides to be *shown live* in W2, W3 and W6 for feedback, consistent with the no-upload privacy design. *Content and facilitation.*
- **R11. Close the confidence loop.**
  - Use the L02 routine before every workshop performance (one line in the round log).
  - In L30, compare the final keynote with the L03 baseline recording and the L01 speaking profile, as L01 promises.
  - *Content.*
- **R12. Speaking Studio (local-first, approved).** Build it as approved — recording, playback, timing, pauses, rate, on the device — so that self-practice produces measured evidence that learners can bring to feedback. It supports human feedback but does not replace it. *Platform, Stage 4.*

---

## 9. Proposed implementation sequence

This sequence fits the approved eight-stage completion plan. It changes no approved content without separate approval.

1. **Decide (you).**
   - Accept or adjust R1 (which assignments get instructor feedback) and R2 (the performance ladder and its rungs).
   - Decide R7 (rubric) and R8 (8–10 vs 15 minutes).
   - Decide whether to approve R6 (wording only).
2. **Write W2 as the first performance-and-feedback workshop.**
   - Its contents: a complete 5-minute talk, a listener check of the opening and message, two questions, and slides shown live.
   - It uses the W1 template and the R2 and R3 patterns.
3. **Write Modules 5–6 (L13–L16)** with performed practice:
   - a 60–90-second narrative;
   - one explanation delivered to two audiences;
   - absolute and relative risk spoken aloud.
4. **Write Module 7 (L17–L19, W3)** with the following:
   - attention across a talk (R4);
   - the 5-minute oral and two-minute pitch (L18);
   - W3 as the 10-minute timed simulation with Q&A and a technical rehearsal (R9).
5. **Write Module 8 (L20–L22, W4)** with performed answers and the out-of-scope question (R3).
6. **Write Modules 9–10 (L23–L26, W5).**
7. **Write Modules 11–12 (L27–L30, W6)**, including the following:
   - the full dress rehearsal;
   - the revised rubric;
   - the baseline comparison (R11);
   - an optional longer keynote (R8).
8. **Platform, in parallel with steps 2–7:**
   - the lesson-assignment review workflow (R1), before the pilot;
   - the final-assessment workflow (L29–L30);
   - the local-first Speaking Studio (R12).
9. **External production:** the video package, including the three full-length model performances (R5), recorded only after the corresponding content is approved.

---

## 10. Curriculum content, platform implementation and external dependencies

| Area | Curriculum content (authored and in source) | Platform (implemented and tested) | Awaiting external production or configuration |
|---|---|---|---|
| Lessons L01–L12 | Authored. Approval: L01–L03 and L07–L10 approved; L04–L06, L11 and L12 awaiting. | Lesson player, exercises with server-side minimum length, scored quizzes (pass: at least 5 of 6), assignment submission, completion rules, progressive module unlocking | Instructor videos (not recorded) |
| Lessons L13–L30 | Outline only | Shown as “Outline only”; cannot be completed | Authoring and academic approval |
| W1 | Authored (awaiting approval), with four PDF workbooks | Practice Rounds with save, pause and resume, random pressure cards, round logs, readiness check, Final Task, staff assessment screen with MFA, Competent status, audit | Briefing and model-performance videos; instructors to observe Round 3 live; facilitated groups |
| W2–W6 | Outline only | — | Authoring; facilitators and instructors |
| Lesson assignment feedback | Criteria written in every lesson | **Not implemented** (submission only) | Instructor capacity |
| Final keynote | Outline (L29–L30); rubric weights in data | **Not implemented** | Instructors; observation format |
| Speaking Studio | Referred to in L03, L07 (wording awaiting confirmation) and public pages | Preview page; non-functional recorder controls | Local-first version approved, not built. Upload or analysis: consent process, DPIA, processor agreements. |
| AI teachers and Simulation Centre | Named in every lesson; roles planned for W3–W5 | Profile pages; conversation “Opens in Stage 4” | Language-model provider, budget, DPIA, AI Act classification, transparency notices |
| Peer practice | W1 facilitated roles and feedback protocol | No peer features in the platform (by design, peers meet in facilitated sessions) | Facilitated sessions |

---

*End of audit. No implementation has begun. Waiting for your review and approval.*
