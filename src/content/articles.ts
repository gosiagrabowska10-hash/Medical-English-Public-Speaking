export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "quote"; text: string };

export type Article = {
  slug: string;
  title: string;
  description: string;
  category: string;
  published: string; // ISO date
  updated?: string; // ISO date of the last substantive revision
  readingMinutes: number;
  author: string;
  body: Block[];
};

export const articles: Article[] = [
  {
    slug: "body-language-at-the-lectern-medical-presentations",
    title: "Body Language at the Lectern: Stance, Eye Contact and Gestures for Medical Speakers",
    description:
      "Practical habits for the first five seconds, eye contact across a room, gestures that carry meaning and the use of space at the lectern, for clinicians and researchers who present.",
    category: "Presence and Delivery",
    published: "2026-12-25",
    readingMinutes: 8,
    author: "The Academy Editorial Team",
    body: [
      { type: "p", text: "Before you say your first sentence, the audience has already formed an impression from how you walk to the lectern, where you look and what your hands are doing. If you present in a second language, physical presence can be a powerful ally: a calm stance, steady eye contact and purposeful gestures signal confidence even when you are searching for a word. It can also work against you, when the effort of speaking pulls your eyes to the slides and your hands to the clicker." },
      { type: "p", text: "This article treats body language as a set of practical, learnable habits rather than a performance. It covers your stance and the first five seconds, eye contact across a room, gestures that support your structure, and the use of space, screen and pointer." },
      { type: "h2", text: "What audiences read from your body — and what they do not" },
      { type: "p", text: "Audiences form impressions quickly, and nonverbal behaviour contributes to them. In a well-known study, observers’ ratings of teachers based on very short silent video clips were related to end-of-term student evaluations (Ambady and Rosenthal, 1993). A speaker who looks at the audience, stands steadily and moves with purpose is more likely to be perceived as prepared and credible than one who reads from the screen and sways behind the lectern, before either has said anything substantive." },
      { type: "p", text: "Two popular claims deserve caution. The first is that “93 per cent of communication is nonverbal”. This figure is a misreading of experiments from the 1960s that asked listeners to judge a speaker’s feelings from single words spoken in different tones of voice (Mehrabian and Ferris, 1967); it does not describe how audiences understand a scientific presentation, where content is essential. The second is that a two-minute “power pose” changes your hormone levels. A large replication study did not find the hormonal effects (Ranehill and colleagues, 2015). A stable, open posture is still worth practising, for simpler reasons: it supports breathing and projection, it reduces distracting movement, and it is perceived as calm." },
      { type: "p", text: "Body language is also cultural. Norms for eye contact, distance and gesture vary between countries and between specialties. At international meetings, the most reliable strategy is moderate and readable: steady eye contact without staring, open gestures within the width of your body, and stillness when you deliver key information." },
      { type: "h2", text: "A grounded stance" },
      { type: "p", text: "A grounded stance is simple: feet roughly hip-width apart, weight evenly distributed, knees soft rather than locked, shoulders relaxed and hands resting at about waist height or loosely by your sides. From this neutral position you can move, gesture and breathe freely. Common habits under pressure — shifting weight from foot to foot, crossing the legs, gripping the lectern or putting your hands in your pockets — are rarely noticed by the speaker but are very visible to the audience." },
      { type: "h2", text: "The first five seconds" },
      { type: "p", text: "Arrive, place your notes, stand in your neutral position, look at the audience, breathe, and only then begin. Starting to speak while still walking, or while looking down at the laptop, makes the opening sound rushed and hides your face at the moment the audience is forming its first impression. The pause will feel long to you and look composed to everyone else." },
      { type: "quote", text: "Rehearse your entrance, not just your opening sentence: walk to the lectern, find your stance, look up and breathe before the first word." },
      { type: "p", text: "Two or three rehearsals of the entrance are usually enough to make it automatic." },
      { type: "h2", text: "Eye contact across the room" },
      { type: "p", text: "Eye contact tells listeners that you are speaking to them rather than reciting. In a large room, divide the audience mentally into sections — front left, back centre, back right, and so on — and move your gaze between them, holding it with one person for roughly the length of a thought group before moving on. Include the back and the edges of the room, which speakers tend to forget." },
      { type: "p", text: "Notes and slides compete for your eyes, especially when you speak in a second language. Use a simple sequence: glance down to collect the next phrase, look up, and then speak. Speaking while reading pulls the voice down into the lectern and the eyes away from the audience; collecting the phrase first and delivering it to a person keeps both. With slides, the same rule applies: look at the screen to check, then turn back before you talk." },
      { type: "h2", text: "Gestures that carry meaning" },
      { type: "p", text: "Gestures are not decoration. When they are linked to what you are saying, they help listeners follow you and can help you find your words. A meta-analysis of studies on gesture and comprehension found an overall moderate benefit for listeners’ understanding, with larger effects for gestures depicting physical actions and when gestures were not completely redundant with the words (Hostetter, 2011). Useful presentation gestures are few and easy to learn:" },
      { type: "ul", items: [
        "Counting on your fingers as you enumerate points: “There are three things I’d like you to notice.”",
        "Showing two sides with two hands when you contrast: “On the one hand…, on the other hand…”",
        "A horizontal sweep for a timeline.",
        "An open palm towards the screen when you direct attention to a figure: “Let me draw your attention to the curve on the right.”",
      ] },
      { type: "p", text: "Keep most gestures within the width of your body and at roughly waist-to-chest height, where they are visible but calm. Equally important is stillness. Deliver your key message with your hands still and your body facing the audience: movement just before a key point and stillness during it is a pattern audiences read as emphasis. Distracting movements — clicking a pen, playing with the clicker, adjusting glasses or touching the face — usually increase under stress. Noticing your own two or three habits in a recording is the first step to reducing them." },
      { type: "h2", text: "Space, screen and pointer" },
      { type: "p", text: "If the room allows it, step away from the lectern for parts of your talk, such as the opening, a story or the conclusion. Move with purpose: walk during transitions between sections and stand still when you make a point. Stand to the side of the screen rather than in front of the projector, ideally on the side that lets you face the audience while gesturing towards the slide." },
      { type: "p", text: "Use the laser pointer sparingly. A shaking dot draws attention to nervous hands; a slow circle around a feature, held still, does not. Better still, build the emphasis into the slide with a highlight or an arrow, so that you can face the audience. Test the clicker in advance and hold it in your less expressive hand, so that your other hand is free for gestures." },
      { type: "h2", text: "Two illustrative examples" },
      { type: "p", text: "These examples are illustrative, not case reports. A specialty trainee presenting MRI images at a neurology grand round stands in front of the screen and describes each image while looking at it, her back half-turned to the audience. In rehearsal she moves to the left of the screen, points with an open hand while silent, turns back and says: “This is the lesion — [pause] — and it is in the brainstem.” Her slides and her words are unchanged; the audience now sees her face when she delivers the finding." },
      { type: "p", text: "A colorectal surgeon giving an eight-minute oral presentation grips the lectern with both hands for the whole talk and sways slightly forward and back. Watching his recording, he notices that his hands never move, even when he lists three complications. In the next rehearsal he starts with his hands resting on the lectern, releases them to count “bleeding, leak and infection” on his fingers, and returns to the neutral position for his conclusion. The swaying stops once his weight is even." },
      { type: "h2", text: "Try it: a two-minute video audit" },
      { type: "ul", items: [
        "Record two minutes of a real talk standing, as you would deliver it, with the camera showing your whole upper body.",
        "Watch the recording once without sound. Note your stance, where you look, what your hands do and any repeated movements.",
        "Choose two changes: one to add (for example, enumerating gestures or sectioned eye contact) and one to reduce (for example, swaying or clicker play).",
        "Record the same two minutes again with the changes, and compare the two recordings without sound.",
      ] },
      { type: "p", text: "Your recordings stay with you: keep them on your own device." },
      { type: "h2", text: "Sources" },
      { type: "ul", items: [
        "Ambady, N., & Rosenthal, R. (1993). Half a minute: Predicting teacher evaluations from thin slices of nonverbal behavior and physical attractiveness. Journal of Personality and Social Psychology, 64(3), 431–441.",
        "Mehrabian, A., & Ferris, S. R. (1967). Inference of attitudes from nonverbal communication in two channels. Journal of Consulting Psychology, 31(3), 248–252.",
        "Ranehill, E., Dreber, A., Johannesson, M., Leiberg, S., Sul, S., & Weber, R. A. (2015). Assessing the robustness of power posing: No effect on hormones and risk tolerance in a large sample of men and women. Psychological Science, 26(5), 653–656.",
        "Hostetter, A. B. (2011). When do gestures communicate? A meta-analysis. Psychological Bulletin, 137(2), 297–315.",
      ] },
    ],
  },
  {
    slug: "speaker-identity-three-words-medical-speakers",
    title: "Your Speaker Identity in Three Words: From “Be More Confident” to Goals You Can See",
    description:
      "How clinicians and researchers can name the strengths they already have, choose three words for the speaker they want to be, and turn them into observable goals.",
    category: "Speaker Development",
    published: "2026-12-25",
    readingMinutes: 6,
    author: "The Academy Editorial Team",
    body: [
      { type: "p", text: "Authority in medical speaking does not come from sounding like someone else. It comes from a clear sense of what you know, how you want to be heard, and what you are working to improve. This article turns the general wish to “be more confident” into a professional speaker identity and a few concrete goals, starting from an honest recording of how you speak today." },
      { type: "h2", text: "Where a speaker’s authority comes from" },
      { type: "p", text: "Audiences at medical meetings judge speakers quickly, and they judge them on more than language. A useful framework, which goes back to classical rhetoric, distinguishes three sources of persuasion: the credibility of the speaker, the logic of the argument, and the connection with the audience. For a medical speaker, credibility comes from expertise and integrity: knowing the field, being precise about what the evidence shows, and being honest about its limits. Logic comes from a clear structure and a well-chosen core message. Connection comes from showing why the topic matters to the people in the room." },
      { type: "p", text: "None of these depends on a native accent. A second-language speaker who is precise, well organised and relevant has every source of authority available. The work is to make those qualities audible: to deliver them clearly enough that the audience recognises them." },
      { type: "h2", text: "Start with the strengths you already have" },
      { type: "p", text: "Medical professionals bring real advantages to the podium, and it is worth naming them explicitly. You explain complex information to patients and families, often under time pressure and in difficult circumstances. You present cases in a structured way, from history to plan. You are used to reasoning from evidence, weighing uncertainty and making decisions. Many of you teach students and junior colleagues. Some of you speak two or three languages, which gives you a sharp awareness of how meaning can be lost." },
      { type: "p", text: "Begin with an audit. List the situations in which you already communicate well — a family meeting, a handover, a bedside teaching session — and ask what you do there that works. Often the answer is surprisingly transferable: you slow down for a worried family, you check understanding, you choose simple words for a complex idea. These are presentation skills. Part of your development is simply bringing them onto the stage." },
      { type: "h2", text: "Choose three words" },
      { type: "p", text: "Choose three words that you would like an audience to use about you after a talk: for example “clear, practical, warm” or “precise, calm, curious”. Avoid words that describe a personality you do not have. A calm and precise speaker does not need to become theatrical to be effective; trying to perform a different personality adds yet another task to an already demanding situation." },
      { type: "p", text: "Each word should guide concrete choices. “Clear” might mean one message per slide and a summary at the end of each section. “Practical” might mean ending every talk with what the audience can do on Monday. “Curious” might mean opening with a genuine question from your own practice. Writing down these links turns an abstract identity into decisions you can rehearse and evaluate." },
      { type: "quote", text: "Write your three words on the first page of your speaker notes, and check one delivery choice against each word when you rehearse." },
      { type: "p", text: "Illustrative example: a paediatric neurologist who teaches international fellows chose “clear, calm, curious”. Clear: one message per slide, stated in the slide title as a full sentence. Calm: a deliberate pause before every data slide. Curious: each teaching session opens with a real clinical question from her practice. After three weeks, fellows began to describe her sessions in almost exactly those words, without knowing she had chosen them." },
      { type: "h2", text: "Turn the words into goals you can see" },
      { type: "p", text: "Vague goals such as “be more confident” or “improve my English” are hard to act on and impossible to evaluate. Useful speaking goals describe behaviour that you or an observer can see or hear: speaking at a comfortable pace, pausing before each key result, opening without an apology, or answering three questions without looking at your notes." },
      { type: "p", text: "Add an if–then plan to each goal: a specific situation and a specific action. “If the chair shows the two-minute sign, then I will move to my conclusion slide and say my take-home message.” Plans of this kind link the goal to the moment when you need it, which is precisely when you have least attention to spare." },
      { type: "p", text: "Research on goal setting has found that specific, challenging goals generally lead to better performance than vague instructions to “do your best” (Locke and Latham, 2002). Studies of implementation intentions — plans in the form “if situation X, then I will do Y” — have found that they help people act on their goals (Gollwitzer, 1999)." },
      { type: "h2", text: "Record a baseline" },
      { type: "p", text: "You cannot see progress without a starting point. Record yourself giving a two-minute summary of your current work, as you would at the start of a conference talk, with your phone or a laptop. Listen once for content and once for delivery, and note what you hear: pace, pauses, fillers, and moments where you search for words. Keep the recording on your own device." },
      { type: "p", text: "Illustrative example: a consultant anaesthetist preparing for a national meeting set the goal “to sound more confident in English”. After the baseline recording, she noticed that she spoke very quickly in the first minute and said “so” at the start of most sentences. Her revised goals were to open every talk with a rehearsed 60-word introduction and two pauses, and to reduce sentence-initial “so” to no more than three per five minutes. Each goal could be checked in her next recording." },
      { type: "p", text: "Improvement comes from focused practice on one element at a time, with feedback, rather than from simply repeating whole talks. Research on expert performance distinguishes this kind of deliberate practice from simple repetition and associates it with the development of expertise (Ericsson, Krampe and Tesch-Römer, 1993). Choose one goal at a time, practise it in short sessions, and record again." },
      { type: "h2", text: "Try it: three words, three goals" },
      { type: "ul", items: [
        "Record a two-minute summary of your current work and listen to it twice: once for content, once for delivery.",
        "Choose three words for your professional voice and link each to one concrete delivery choice.",
        "Write three observable goals based on what you heard in your recording.",
        "Add an if–then plan to each goal.",
      ] },
      { type: "h2", text: "Sources" },
      { type: "ul", items: [
        "Locke, E. A., & Latham, G. P. (2002). Building a practically useful theory of goal setting and task motivation: A 35-year odyssey. American Psychologist, 57(9), 705–717.",
        "Gollwitzer, P. M. (1999). Implementation intentions: Strong effects of simple plans. American Psychologist, 54(7), 493–503.",
        "Ericsson, K. A., Krampe, R. T., & Tesch-Römer, C. (1993). The role of deliberate practice in the acquisition of expert performance. Psychological Review, 100(3), 363–406.",
      ] },
    ],
  },
];

/** Editorial plan: planned topics (not yet written). Topics follow the content split with Doctor Speaker Lab (docs/growth/DECISIONS_LOG.md, B-3). */
export const forthcoming = [
  { category: "Presence and Delivery", title: "Being Heard in a Large Room: Voice Projection and Vocal Variety" },
  { category: "From Paper to Talk", title: "From Written Abstract to Spoken Script" },
  { category: "Medical Storytelling", title: "Ethical Case Narratives: Telling Patient Stories Without Patient Data" },
  { category: "Media Communication", title: "Preparing for Your First Media Interview as a Doctor" },
  { category: "Leadership", title: "Leadership Communication for Clinicians" },
  { category: "Congress Roles", title: "Chairing a Conference Session" },
];
