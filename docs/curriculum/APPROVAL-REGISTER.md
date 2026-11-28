# Academic Approval Register — The Medical Speaking Academy

**Created:** 28 November 2026 · **Source commit:** `7064486d7bb3b3c9dd46750514ed61f1b37f5841`
**Status of this register:** a governance record, created at the Academy Owner's request. It records the status of decisions as found in the source documents. **Creating it approves nothing and implements nothing.**

---

## 1. Purpose and governance rules

1. **Purpose.** The register records the Academy Owner's academic decisions and distinguishes them from directions approved in principle, proposals, open questions and implemented changes.
2. **A Git commit is not academic approval.** Commit `7064486` preserved eight planning documents. It did not approve their contents.
3. **A recommendation is not approval.** Recommendations, options, analyses and interpretations written by the assistant (Claude) are not decisions, even where the Owner has expressed support in principle. *(No recommendation from any other assistant appears in the inspected sources.)*
4. **Planning approval is not implementation approval.** A decision approved for planning purposes does not authorise writing content, changing source files or the schedule, changing published rules, platform work, or commits, unless the decision says so.
5. **Restrictions are preserved.** Any restriction attached to a decision in its source is part of the decision and is recorded here.
6. **Conflicts stay unresolved.** Where sources conflict or approval cannot be verified, the status is **UNRESOLVED** or **UNVERIFIED — USER CONFIRMATION REQUIRED**.
7. **Changing a status.** A status may change only on an explicit decision by the Academy Owner, recorded here with its date and source (§7).

**Status vocabulary**

| Status | Meaning |
|---|---|
| **APPROVED — PLANNING PURPOSES** | Approved by the Owner, as recorded in the source; does not authorise implementation unless stated |
| **APPROVED IN PRINCIPLE — PLANNING ONLY** | A direction approved in principle; not a final decision; no implementation |
| **SUPPORTED IN PRINCIPLE — AWAITING EXPLICIT APPROVAL** | The Owner has expressed support; the source states that it is not yet final |
| **AWAITING EXPLICIT APPROVAL** | A proposal or recommendation; not approved |
| **UNRESOLVED** | Conflicting sources or proposals; needs an Owner decision |
| **UNVERIFIED — USER CONFIRMATION REQUIRED** | The approval status cannot be verified from the repository |

**Abbreviations used for the source documents** (all in `docs/curriculum/` unless stated otherwise):
- **Plan** = `PUBLIC-SPEAKING-IMPLEMENTATION-PLAN.md` (Revision 9);
- **Direction** = `APPROVED-ACADEMIC-DIRECTION.md`;
- **Options** = `ACADEMIC-DECISION-OPTIONS.md`;
- **Supplement** = `ACADEMIC-DECISION-SUPPLEMENT.md`;
- **Addendum** = `ACADEMIC-DECISION-SUPPLEMENT-ADDENDUM.md`;
- **ExamProc** = `ACADEMIC-DECISION-EXAM-PROCEDURE.md` (Revision 3);
- **Review** = `ROADMAP-ACADEMIC-REVIEW.md`;
- **Roadmap** = `COURSE-PRODUCTION-ROADMAP.md`.

---

## 2. Formally approved decisions (C1–C19)

**Source and scope.** Plan §1.1–§1.2c. The Plan's status note (lines 5–10) states that decisions marked *Confirmed* “were approved by the Academy Owner *for planning purposes only*”. They do not authorise platform changes, writing W2 in full, changes to published assessment rules, or changes to approved lesson content.

**Dates.** §1.1 is dated 28 November 2026. §1.2–§1.2c give no date in the decision tables; the Plan's revision history (§13) dates every revision 28 November 2026.

**Approver.** The Academy Owner, as recorded in the Plan.

| ID | Decision (concise) | Source | Approval status | Implementation status | Restrictions and dependencies |
|---|---|---|---|---|---|
| **C1** | The final examination is an 8–10-minute keynote-style scientific presentation followed by Q&A | Plan §1.1 | APPROVED — PLANNING PURPOSES · 28 Nov 2026 | **Not implemented.** No examination workflow (Plan §8.3). The duration is already stated in `src/content/curriculum.ts` (Module 12). | The rubric and pass standard are proposals (§4.3) |
| **C2** | Human instructor feedback on selected key lesson assignments and on every workshop | Plan §1.1 | APPROVED — PLANNING PURPOSES · 28 Nov 2026 | **Partly.** An instructor assessment workflow exists for workshops (W1). **No workflow for lesson assignments** (Plan §0, §8.1). | Instructor capacity is not in place (Plan §9) |
| **C3** | Q&A starts in W2; every presentation from W2 onwards is followed by audience questions | Plan §1.1 (made precise by C11) | APPROVED — PLANNING PURPOSES · 28 Nov 2026 | Not implemented (W2 is not written) | — |
| **C4** | Visual communication and slide presentation are explicitly assessed in the final examination | Plan §1.1 | APPROVED — PLANNING PURPOSES · 28 Nov 2026 | **Not implemented.** The published rubric (`curriculum.ts`, `/methodology`) has no such criterion (Review X3). | Published rubric unchanged until D-C1 and D-E1 are decided |
| **C5** | Video-wording corrections in L01, L02, L03, L08 and L09 | Plan §1.1, §11 | APPROVED · 28 Nov 2026 (authorised as a source change) | **Implemented** in commit `2b3f3c9` (lesson sources and regenerated seed) | Wording only; no other content changed (Plan §11) |
| **C6** | W2 facilitated: 150 minutes; at most three learners; instructor-led; the instructor observes every performance; peer feedback never replaces the instructor | Plan §1.2 | APPROVED — PLANNING PURPOSES | **Not implemented.** `src/content/lessons.ts` still schedules W2 at 120 minutes. | The schedule change is not authorised (C19) |
| **C7** | W2 independent route: a 40-minute live instructor session with a full second performance; equivalent standard; disclosure that the instructor is also the listener | Plan §1.2 | APPROVED — PLANNING PURPOSES | Not implemented | Depends on D-A5 (interim structure review) |
| **C8** | W2 Competent rule: at least 6 of 8 criteria Competent; criteria 2 and 6 Competent; none at Beginning; only an instructor confirms; Workshop Completed and Competent stay separate | Plan §1.2 | APPROVED — PLANNING PURPOSES | Not implemented | — |
| **C9** | Checkpoints: L03, L10, L11, L16, L17, L29, every workshop, the final examination; L09 and L12 self-assessed | Plan §1.2 | APPROVED — PLANNING PURPOSES | Not implemented (no lesson review workflow) | L16, L17 and L29 are not written; C14 applies |
| **C10** | *Proposed* feedback response target of 5 working days. It is a service standard that requires capacity, and the Academy does not claim that capacity. | Plan §1.2 | APPROVED — PLANNING PURPOSES. **The approved text is itself a proposed target, not a commitment.** | Not implemented; capacity is not in place | Not to be promised to learners until capacity exists (Plan §3.5) |
| **C11** | From W2 onwards, every substantive presentation task (including in lessons) is followed by at least two audience questions; short drills are excluded | Plan §1.2 | APPROVED — PLANNING PURPOSES | Not implemented | Self-study application in C16 |
| **C12** | Final-examination Q&A: up to 7 minutes; at least three questions; a fourth if time allows; at least one outside expertise or beyond the data; the speaker never guesses | Plan §1.2 | APPROVED — PLANNING PURPOSES | Not implemented | — |
| **C13** | Examination format: live delivery is the standard; a recording shown live only as an approved adjustment | Plan §1.2 | APPROVED — PLANNING PURPOSES | Not implemented | — |
| **C14** | Approval gates: no new lesson or workshop becomes a prerequisite until written and approved; W2 is not written in full until its blueprint and prerequisite lessons are approved | Plan §1.2 | APPROVED — PLANNING PURPOSES | Governance rule; nothing to implement technically | Applies to every gating proposal (for example D-B3) |
| **C15** | Instructor observation and individual feedback in every workshop, including W1 (every learner's Round 3); a peer-only route does not satisfy it; Workshop Completed and Competent separate | Plan §1.2a | APPROVED — PLANNING PURPOSES | **Not implemented.** W1's text still contains a peer-only route (Plan §3.9). It is an operational requirement until a workflow exists. | W1 source not changed; reconciliation is due in the W1 review |
| **C16** | Self-study presentation tasks: at least two simulated questions from the stage deck, labelled self-practice, answers recorded or submitted, self-assessed; never counts as live interaction | Plan §1.2a | APPROVED — PLANNING PURPOSES | Not implemented (no decks exist) | — |
| **C17** | The fictional Academy practice talk is a clearly labelled fallback only | Plan §1.2b | APPROVED — PLANNING PURPOSES | Not implemented (not written) | Never presented as real research or data |
| **C18** | No additional slide safeguard in W2; C8 unchanged; criterion 5 is not mandatory | Plan §1.2b | APPROVED — PLANNING PURPOSES | No implementation required | — |
| **C19** | The W2 blueprint (Plan §2, as in Revision 7) is approved as the instructional planning blueprint | Plan §1.2c | APPROVED — PLANNING PURPOSES | Not implemented (W2 not written) | **Does not authorise:** writing W2 in full; source-file changes; the feedback workflow or workshop engine; the 120 → 150 schedule change; rubric or assessment-rule changes; platform changes or commits. **Still requires approval:** L06; L11 and L12 (v4); W1 (with its C15 reconciliation). |

**Former IDs resolved by these decisions** (Plan §10): D-A1 → C6; D-A2 → C7; D-A3 → C8; D-B1 → C9; D-B2 → C10; D-C5 → C13; D-D1 → C12; D-D3 → C11; D-A6 → C15; D-D4 → C16; D-A7 → C17; D-A8 → C18; D-A4 → C19.

---

## 3. Approved academic directions (AD-1 to AD-5)

**Source:** Direction §1 (dated 28 November 2026). These directions derive from the Owner's response to Review X7–X10 and X14.

**Restriction attached to every AD** (Direction header and §1): the directions **do not authorise** writing lessons or workshops, schedule changes, source-file edits, platform implementation or commits.

| ID | Direction | Source | Status |
|---|---|---|---|
| **AD-1** | Keep the schedule; W3 uses probing but non-hostile questions with an extended answering guide; difficult, hostile and out-of-scope questions remain for the later stages (L21, L22, W4, the final examination) | Direction §1 (from Review X8, Option A) | **APPROVED IN PRINCIPLE — PLANNING ONLY** |
| **AD-2** | Keynote topic selection and preparation begin in L17; complete 8–10-minute self-study keynote rehearsals in L27 and L28; W6 includes a full observed keynote, genuine Q&A, instructor feedback and a targeted repeat of the weakest section | Direction §1 (Review X9) | **APPROVED IN PRINCIPLE — PLANNING ONLY** |
| **AD-3** | A complete fictional, annotated model keynote and model expert Q&A; written first, video later | Direction §1 (Review X10) | **APPROVED IN PRINCIPLE — PLANNING ONLY** |
| **AD-4** | C15 preserved: instructor observation and individual feedback in every workshop | Direction §1 (Review X7) | **APPROVED IN PRINCIPLE — PLANNING ONLY** (C15 itself is an approved decision, §2) |
| **AD-5** | Vocabulary: *simulated questions* (self-study), *live role-play* (W3–W5), *live expert Q&A* (final examination) | Direction §1 (Review X14) | **APPROVED IN PRINCIPLE — PLANNING ONLY** |

**Pending change to AD-1.** Adding W5 to AD-1's list of later stages is **SUPPORTED IN PRINCIPLE — AWAITING EXPLICIT APPROVAL** (Addendum S-5). It is **not recorded** in Direction §1, which still reads “L21, L22, W4, the final examination”.

---

## 4. Pending academic proposals

### 4.1 P-D1 to P-D9 (Direction §4)

| ID | Question | Recommended (by the assistant) | Alternatives | Status | Consequences if approved | Related |
|---|---|---|---|---|---|---|
| **P-D1** | Do L17 and W3 develop the same keynote? | Yes: the L17 recording is the first version, W3 the developed version | A separate research talk | **AWAITING EXPLICIT APPROVAL** | Rewording of the L17 and W3 summaries (“research” talk); whether the practice talk may be a keynote basis | AD-2; Direction §2 D-1 |
| **P-D2** | Does W3 exclude questions beyond the data or outside expertise? | Yes | Keep rev9's single “edge of the data” question | **AWAITING EXPLICIT APPROVAL** | Revision of Plan §4.2 stage 3; one live occasion (W4) before the final unless Option 2A is adopted | AD-1; Options Issue 2 |
| **P-D3** | Is the W3 Q&A criterion formative? | Yes | Mandatory | **AWAITING EXPLICIT APPROVAL** | W3's Competent rule (not written) excludes Q&A as a gate | AD-1 |
| **P-D4** | How many W3 performances per learner? | One | Two (needs more time or smaller groups) | **AWAITING EXPLICIT APPROVAL** | W3 group size and a W3 listener check remain undecided | — |
| **P-D5** | W6 group size, listener check, question scope | Four learners; listener check; at least two in-scope questions; out-of-scope not mandatory | — | **AWAITING EXPLICIT APPROVAL.** **Superseded in part by Option 3A (three learners), which is itself only supported in principle (§4.2).** | Alignment of Plan §3.5 and §4.2 stage 9 | Options Issue 3 |
| **P-D6** | Add an instructor checkpoint for L27 or L28? | No; C9 preserved | Add one (changes C9) | **AWAITING EXPLICIT APPROVAL** | No instructor feedback on the keynote between W3 and W6 | C9 |
| **P-D7** | L29's scope after W6; remove topic selection from its summary | Final preparation after W6 | — | **AWAITING EXPLICIT APPROVAL** | `curriculum.ts` L29 wording; **L29 timing conflict** (Week 10 versus the 5-day target), addressed by Option 1C | Options Issue 1; D-B3 |
| **P-D8** | Placement of the model keynote and model Q&A | Model keynote in L17 (referred back in L27 and W6); model Q&A after L20–L22 | — | **AWAITING EXPLICIT APPROVAL** | The written model keynote must exist before L17 is authored | AD-3 |
| **P-D9** | Week 9 workload | Analyse before L27 and L28 are authored; no increase in time; no reduction in practice | — | **AWAITING EXPLICIT APPROVAL** | Addressed by Options Issue 4 | AD-2 |

### 4.2 Options (`ACADEMIC-DECISION-OPTIONS.md`)

The Owner recorded **support in principle** for 1C (subject to the clarified admission criteria), 2A, 3A and 4A (Addendum §0). **That is not final approval.**

| Issue | Recommended option (by the assistant) | Alternatives | Status | Consequences if approved |
|---|---|---|---|---|
| 1 · L29 and the examination (P-D7, D-B3) | **1C:** examination admission decided at W6 (one-page plan + observed keynote); L29 a formative checkpoint with the 5-day target | 1A (early L29 window); 1B (W6 gate, L29 formative, unequal timing) | **SUPPORTED IN PRINCIPLE — AWAITING EXPLICIT APPROVAL** | Changes the proposed gate D-B3; adds W6 pre-work; adds about 1 minute per learner in W6 |
| 2 · Out-of-scope practice (P-D2, P-D5) | **2A:** after L22 only. L22 at least 3 simulated; W4 at least 2 live role-play; W5 one live role-play; L27 and L28 one simulated each; W6 on request | 2B (mandatory at W6); 2C (earlier; contradicts AD-1) | **SUPPORTED IN PRINCIPLE — AWAITING EXPLICIT APPROVAL** | Plan W4 wording (at least one → at least two); deck composition; the W5 addition to AD-1 |
| 3 · W6 feasibility (P-D5) | **3A:** at most three learners per 150-minute session | 3B (four, reduced coaching); 3C (four, 180 minutes; schedule change) | **SUPPORTED IN PRINCIPLE — AWAITING EXPLICIT APPROVAL** | Plan §3.5 W6 workload rises to about 60 minutes per learner (total about 310–370 minutes per learner) |
| 4 · Week 9 (P-D9) | **4A:** L27 and L28 designed around their rehearsals; Week 9 stays at 325 minutes | 4B (move L26 to Week 10; schedule change) as a fallback; 4C (more minutes; excluded by P-D9) | **SUPPORTED IN PRINCIPLE — AWAITING EXPLICIT APPROVAL** | A possible content-standard exception for L27 and L28 |

### 4.3 Open decisions in Plan §10

All are **AWAITING EXPLICIT APPROVAL**.

| ID | Decision |
|---|---|
| D-A5 | Interim structure review for the independent W2 route while the feedback workflow does not exist |
| D-B3 | Gating of the final examination (L29 and W6); would be replaced by Option 1C if that is approved |
| D-B4 | Learner-facing status wording |
| D-C1 | Final rubric: ten criteria and weights (Plan §5.2) |
| D-C2 | Final pass standard (≥ 65%; mandatory criteria; automatic fail for a confidentiality breach), **a proposal in conflict with ExamProc S-6 (§5.2 below)** |
| D-C3 | Distinction grade |
| D-C4 | Moderation model |
| D-C6 | Timing bands (Plan §5.6) |
| D-C7 | Appeals and resit policy. **The Plan describes it as “to be written”; a draft policy partly exists (§5.2, conflict 6).** |
| D-D2 | W3 question format (at least two role-card questions plus one follow-up) |
| D-E1 | Publishing the revised rubric |
| — | Implementation authorisations (Plan §7, steps 4–6 and 8–11) |

### 4.4 Roadmap review items (`ROADMAP-ACADEMIC-REVIEW.md` §1)

X7, X8, X9, X10 and X14 led to AD-1 to AD-5. Their remaining parts (wording updates, W1 reconciliation) are still pending. All other items are **AWAITING EXPLICIT APPROVAL**:

| Item | Subject |
|---|---|
| X1 | Approval register. *This document was created on the Owner's instruction. Its contents record statuses; they are not themselves decisions.* |
| X2 | Committing the planning documents. **Done** on the Owner's authorisation (commit `7064486`, §7). |
| X3 | Final rubric and publication |
| X4 | “Simulated” wording in `curriculum.ts` (Module 12 outcome, L30) and on `/methodology` |
| X5 | W2 summary and format in `curriculum.ts` |
| X6 | W2 schedule change |
| X7 | Wording updates for W1, W5, W6, `CONTENT_STANDARD.md` and the website; W1 reconciliation |
| X11 | A status note on the curriculum audit |
| X12 | Speaking Studio wording in L03 and L07 |
| X13 | Website descriptions |

---

## 5. Examination procedure and unresolved issues

### 5.1 S-1 to S-8

**Precedence of sources.** The Addendum supersedes the Supplement's §1, §2.3 and §4 for S-1 to S-5 (Addendum header). ExamProc covers S-6 to S-8 and differs from the Addendum's S-6 (conflict 1 below).

**Status of the whole set.** The Owner supported the overall direction “subject to clarifications” and stated that no item is final until explicitly confirmed (Addendum header and §0). **No S item is approved.**

| ID | Subject | Current source | Status |
|---|---|---|---|
| S-1 | W6 examination-admission criteria A1–A6, with their evidence and record | Addendum S-1 | **AWAITING EXPLICIT APPROVAL** |
| S-2 | Verification of readiness-critical corrections at the start of the examination slot | Addendum S-2 | **AWAITING EXPLICIT APPROVAL** |
| S-3 | Fundamental delivery problem: an additional full observed performance, or the next available date; no automatic fail | Addendum S-3 | **AWAITING EXPLICIT APPROVAL** |
| S-4 | Outstanding readiness-critical changes: no examination on that date; rescheduled; “Examination rescheduled — readiness not confirmed” | Addendum S-4 | **AWAITING EXPLICIT APPROVAL** |
| S-5 | W5 added to AD-1's later stages; reworded W5 question | Addendum S-5 | **SUPPORTED IN PRINCIPLE — AWAITING EXPLICIT APPROVAL** |
| S-6 | Problems first identified during the examination | **UNRESOLVED** between Addendum S-6 and ExamProc S-6 (conflict 1) | **AWAITING EXPLICIT APPROVAL** |
| S-6.0 | No live final examination until `INCIDENT_RESPONSE.md` is completed, reviewed, approved and operational | ExamProc decisions table | **AWAITING EXPLICIT APPROVAL** |
| S-6.1 | Confidentiality procedure (stop; remove from display; prevent access and copying; no deletion before assessment; preserve securely; interrupted; no result; reschedule) | ExamProc S-6, category 1 | **AWAITING EXPLICIT APPROVAL** |
| S-6.2 | Material scope or evidence-integrity procedure (materiality test; pause; readiness review with written reasons; misconduct routed separately) | ExamProc S-6, category 2 | **AWAITING EXPLICIT APPROVAL** |
| S-6.3 | Ordinary weaknesses assessed through the rubric only | ExamProc S-6, category 3 | **AWAITING EXPLICIT APPROVAL** |
| S-6.4 | Incident documentation and communication (a written incident record, not an audio or video recording) | ExamProc S-6 | **AWAITING EXPLICIT APPROVAL** |
| S-7 | No date promised before a calendar exists; rescheduling is not a failed examination | ExamProc S-7 | **AWAITING EXPLICIT APPROVAL** |
| S-8 | No numerical limit; rescheduled, interrupted and completed examinations distinguished | ExamProc S-8 | **AWAITING EXPLICIT APPROVAL** |

### 5.2 Unresolved conflicts and dependencies (not resolved by this register)

| # | Issue | Sources | Status |
|---|---|---|---|
| 1 | **Addendum S-6** (scope and accuracy issues first seen at the examination assessed through the rubric only) versus **ExamProc S-6, category 2** (pause and readiness review for material cases) | Addendum S-2 and S-6; ExamProc conflict 1 | **UNRESOLVED** |
| 2 | **Readiness review versus “no new admission conditions during the examination”** | Addendum S-2 step 4; ExamProc conflict 2 | **UNRESOLVED** |
| 3 | **Automatic “Not yet passed” for a confidentiality breach** (Plan §5.5 and the criterion 10 descriptor in §5.4, both proposals) versus **interruption and rescheduling without a result** (ExamProc S-6.1) | Plan §5.4, §5.5, D-C2; ExamProc conflict 3 | **UNRESOLVED** |
| 4 | Boundary between a category 2 pause and the proposed rubric criterion 8, level 1 (clarified in ExamProc Revision 3, not approved) | ExamProc conflict 4 | **UNRESOLVED** |
| 5 | **Examination recordings:** whether, by whom, for what purpose, on what basis, with what access, retention and deletion. No recording or consent is assumed. | ExamProc S-6 and conflict 5; Plan §5.7 | **UNRESOLVED** |
| 6 | **Final-examination resit rules:** none exist. The draft `docs/policies/CERTIFICATE_AND_ASSESSMENT_POLICY.md` covers workshop reassessment (“unlimited”) and appeals (14 days; a different assessor; the Academic Director decides final appeals) only. Several documents wrongly describe D-C7 as entirely unwritten. | ExamProc conflict 6 and S-8; Plan §10; Review; Addendum | **UNRESOLVED** |
| 7 | **Incident-response prerequisite.** `docs/operations/INCIDENT_RESPONSE.md` is a draft: roles and contacts are not completed, and it requires review by a data protection specialist. It is not operational. | ExamProc S-6.0 and conflict 7; the policy's own status line | **UNRESOLVED** (a prerequisite to any live final examination, if S-6.0 is approved) |
| 8 | **Definition of “the next available examination date”:** no examination calendar exists | Addendum S-7; ExamProc S-7 | **UNRESOLVED** |
| 9 | **The L29 checkpoint in Week 10 versus the 5-day target (C10) and the examination in the same week** | Direction P-D7; Options Issue 1 | **UNRESOLVED** (Option 1C supported in principle only) |
| 10 | **W3 group size and a W3 listener check** | Direction §4 (P-D4) | **UNRESOLVED** |

---

## 6. Implementation and publication status

**This section keeps academic approval separate from technical implementation and public availability.** Lesson-approval statuses are taken from repository records where they exist.

### 6.1 Content approval status

| Item | Content | Academic approval status | Evidence |
|---|---|---|---|
| Content standard | Written | Approved (“Approved by the Academy on 2026-11-25”) | `docs/CONTENT_STANDARD.md` line 3 |
| L01 | Written (`src/content/lessons/`) | **APPROVED — USER CONFIRMED.** Original approval date: Date not recorded. Confirmation recorded: 28 November 2026. *Provenance:* The user explicitly confirmed the substantive academic approval of this lesson in the conversation on 28 November 2026. The date of the original approval was not recorded. | Owner confirmation, 28 Nov 2026 (§7). Earlier repository text: `docs/CONTENT_STANDARD.md` line 3 (“pending final approval”, not updated); `review-notes-v2.md` |
| L02 | Written (`src/content/lessons/`) | **APPROVED — USER CONFIRMED.** Original approval date: Date not recorded. Confirmation recorded: 28 November 2026. *Provenance:* The user explicitly confirmed the substantive academic approval of this lesson in the conversation on 28 November 2026. The date of the original approval was not recorded. | Owner confirmation, 28 Nov 2026 (§7). Earlier repository text: `docs/CONTENT_STANDARD.md` line 3 (not updated); `review-notes-v2.md` |
| L03 | Written (`src/content/lessons/`) | **APPROVED — USER CONFIRMED.** Original approval date: Date not recorded. Confirmation recorded: 28 November 2026. *Provenance:* The user explicitly confirmed the substantive academic approval of this lesson in the conversation on 28 November 2026. The date of the original approval was not recorded. | Owner confirmation, 28 Nov 2026 (§7). Earlier repository text: `docs/CONTENT_STANDARD.md` line 3 (not updated); `review-notes-v2.md` |
| L07 | Written (`src/content/lessons/`) | **APPROVED — USER CONFIRMED.** Original approval date: Date not recorded. Confirmation recorded: 28 November 2026. *Provenance:* The user explicitly confirmed the substantive academic approval of this lesson in the conversation on 28 November 2026. The date of the original approval was not recorded. | Owner confirmation, 28 Nov 2026 (§7). Earlier repository text: `docs/CONTENT_STANDARD.md` line 3 (not updated); `review-notes-v2.md` |
| L08 | Written (`src/content/lessons/`) | **APPROVED — USER CONFIRMED.** Original approval date: Date not recorded. Confirmation recorded: 28 November 2026. *Provenance:* The user explicitly confirmed the substantive academic approval of this lesson in the conversation on 28 November 2026. The date of the original approval was not recorded. | Owner confirmation, 28 Nov 2026 (§7). Earlier repository text: `review-notes-L08-L09.md` (submitted for review) |
| L09 | Written (`src/content/lessons/`) | **APPROVED — USER CONFIRMED.** Original approval date: Date not recorded. Confirmation recorded: 28 November 2026. *Provenance:* The user explicitly confirmed the substantive academic approval of this lesson in the conversation on 28 November 2026. The date of the original approval was not recorded. | Owner confirmation, 28 Nov 2026 (§7). Earlier repository text: `review-notes-L08-L09.md` (submitted for review) |
| L10 | Written | Approved (“L10 approved by the Academy Owner in v3”). Date not recorded. | `review-notes-L10-L12-v4.md` line 3 |
| L11, L12 | Written (v4) | **Awaiting academic review** (“under review”) | `review-notes-L10-L12-v4.md` line 3; Plan C19 |
| L04, L05, L06 | Written (v3) | **Awaiting academic review** (“Revised — awaiting instructor approval”) | `review-notes-L04-L06-v3.md` line 3 |
| W1 | Written (complete package) | **Structure approved** (26 November 2026, per `workshop-W1-review-notes.md` line 1); **package awaiting review**; inconsistent with C15 | `workshop-W1-review-notes.md`; Plan §3.9 |
| L03, L07 Speaking Studio wording (A1–A3) | Proposed; not changed in the source | **UNVERIFIED — USER CONFIRMATION REQUIRED.** Described as “approved in direction only, awaiting side-by-side confirmation”; no repository record of the direction approval exists. | Roadmap §2.2; Review X12 |
| W2 | Blueprint only (Plan §2) | Blueprint APPROVED — PLANNING PURPOSES (C19); content not written | Plan C19 |
| L13–L30, W3–W6 | Outline only (`curriculum.ts`) | Not written | Roadmap §1 |

**Approval of L01, L02, L03, L07, L08 and L09 covers academic content only.** It does not mean that any outstanding production work is complete. Still outstanding:
- **All six:** instructor videos not produced (Roadmap §2.2); independent source verification open.
- **L03 and L07:** the Speaking Studio wording (A1–A3) remains **UNVERIFIED — USER CONFIRMATION REQUIRED** (row above). The Speaking Studio is not implemented (§6.2).
- **L01, L02, L03, L08 and L09:** the C5 video-wording corrections are implemented (commit `2b3f3c9`).
- **`docs/CONTENT_STANDARD.md` line 3** still describes L01, L02, L03 and L07 as “pending final approval”. That file is not changed by this register; the inconsistency remains until its correction is authorised (Review X1).

### 6.2 Technical implementation and publication

| Item | Status | Evidence |
|---|---|---|
| Lesson player, quizzes, assignment submission, module unlocking | **Implemented in the application** | Plan §0, §8; repository |
| W1 practice rounds and instructor assessment (Competent) | **Implemented in the application** | `CERTIFICATE_AND_ASSESSMENT_POLICY.md` §1 (marked [Implemented]); Plan §0 |
| Lesson-assignment review workflow (C2, C9) | **Not implemented** | Plan §8.1 |
| Workshop engine for W2 and later workshops | **Not implemented**; **blocked** (W1-specific schema) | Plan §0, §8.2 |
| Final-examination workflow | **Not implemented** | Plan §8.3 |
| W2 schedule at 150 minutes (C6) | **Not implemented** (still 120 minutes) | `src/content/lessons.ts` |
| Published final rubric | **Implemented and published (eight criteria)**; differs from C4 and the proposal D-C1 | `curriculum.ts`; `/methodology`; Review X3 |
| Instructor videos | **Not produced** | Roadmap §2 |
| Speaking Studio, AI teachers | **Not implemented** | Plan §12; `docs/product/INTERACTIVE_ROADMAP.md` |
| Website descriptions of planned features (X13) | **Not corrected** | Review X13 |
| Public deployment of the website | **Not verified** | Review X13 |
| `CERTIFICATE_AND_ASSESSMENT_POLICY.md` | **Drafted**; requires review by the Academic Director and a consumer lawyer | The policy's status line |
| `ACADEMIC_INTEGRITY_POLICY.md` | **Drafted**; requires review by the Academic Director | The policy's status line |
| `INCIDENT_RESPONSE.md` | **Drafted**; requires review by a data protection specialist; not operational | The policy's status line |
| Instructor capacity | **Not in place** | Plan §9 |

---

## 7. Change history

| Date | Event | Source | Effect on approval status |
|---|---|---|---|
| 28 November 2026 | Commit `2b3f3c9`: Plan rev1 and the C5 video-wording corrections in L01, L02, L03, L08 and L09 | Git | C5 implemented |
| 28 November 2026 | Commit `7064486d7bb3b3c9dd46750514ed61f1b37f5841` preserved the eight planning documents (Plan rev9, Direction, Options, Supplement, Addendum, ExamProc rev3, Review, Roadmap) | Git | **None.** The commit preserved the documents; it did not approve their contents. |
| 28 November 2026 | This register created on the Owner's instruction | — | **None.** It records statuses only. |
| 28 November 2026 | The Owner explicitly confirmed the substantive academic approval of **L01, L02, L03, L07, L08 and L09** | The Owner's confirmation in the conversation of 28 November 2026 | Status changed from **UNVERIFIED — USER CONFIRMATION REQUIRED** to **APPROVED — USER CONFIRMED** (§6.1). Original approval date: Date not recorded. No other status changed. |

**Rule for future changes.** A change to any status in this register must:
1. be supported by an explicit decision of the Academy Owner;
2. be recorded here, with the date, the decision's wording or a precise reference, and its source (a document and section, or the Owner's instruction);
3. leave earlier entries intact. Earlier entries are superseded, not deleted.

**Out of scope.** Commercial decisions (pricing, pilot recruitment) are outside this academic register.

*End of register.*
