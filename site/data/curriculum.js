// Learnora lesson track plan, draft 3 (2026-12-02): Grade 1 to Grade 5 (KG1/KG2 dropped, Grade 5 added).
// Content only. lesson-track-plan.html renders it; the frontend can reuse it later.
// Grade → 3 terms → 4 units per term. Each term has a focus line per skill track.

window.TERMS = [
  { n: 1, months: 'Jan – Apr', days: '21 Feb · 26 Mar · Pohela Boishakh' },
  { n: 2, months: 'May – Aug', days: 'Summer fruits · monsoon · rivers' },
  { n: 3, months: 'Sep – Dec', days: 'Autumn · festivals · 16 Dec · winter' },
];

window.SKILLS = [
  { key: 'read',   label: 'Read',   letter: 'R' },
  { key: 'write',  label: 'Write',  letter: 'W' },
  { key: 'listen', label: 'Listen', letter: 'L' },
  { key: 'speak',  label: 'Speak',  letter: 'S' },
];

window.GRADES = [
  {
    id: 'Grade 1', age: '6–7', title: 'Sounds, letters and first reading',
    stage: 'Stage 1', cefr: 'Pre-A1',
    sounds: 'All 26 letter sounds · letter names · sh ch th ng ck · blends · tricky words',
    goals: {
      read:   'Knows all 26 letter sounds and names, and sh, ch, th, ng, ck. Reads CVC words, words with blends (stop, jump) and short captions.',
      write:  'Forms all small letters, with few b/d mix-ups. Spells CVC words. Writes a sentence with a capital and a full stop.',
      listen: 'Hears first, middle and last sounds. Follows two-step instructions. Answers picture questions about a story.',
      speak:  'Talks in short sentences. Describes a picture in 1–2 sentences. Asks simple questions.',
    },
    terms: [
      { focus: { read: 'All 26 letter sounds, 4–6 a week · CVC blending', write: 'Forming all small letters · b and d practice', listen: 'First and last sound games · classroom instructions', speak: 'Greetings, own name · “I can see a …”' },
        units: [
          ['Hello, friends', 'Greetings, feelings · s, a, t, p, i, n'],
          ['My home and family', 'Rooms, family words · m, d, g, o, c, k'],
          ['Our languages (21 Feb)', 'English and Bangla words · e, u, r, h, b, f, l'],
          ['Food I like', 'Rice, dal, fish, egg · j to z, qu · CVC words'],
        ] },
      { focus: { read: 'sh ch th ng ck · letter names · tricky words set 1 · captions', write: 'Spelling CVC words from dictation · capital letters', listen: 'Two-step instructions · story picture questions', speak: 'One sentence about a picture · yes/no and what questions' },
        units: [
          ['Forest and zoo', 'Tiger, deer, monkey · sh, ch · letter names a–i'],
          ['Water everywhere', 'Bath, pond, duck, splash · th, ng · names j–r'],
          ['People who help us', 'Doctor, farmer, rickshaw puller · ck · he, she, we · names s–z'],
          ['At the bazaar', 'Fruit, vegetables, counting · captions · whole alphabet'],
        ] },
      { focus: { read: 'Blends: stop, jump, frog, milk · 2–3 sentence decodable texts', write: 'Sentence basics: capital, finger space, full stop', listen: 'Middle vowel sounds a e i o u · short stories', speak: 'Retelling from 3 pictures · asking a question' },
        units: [
          ['Six seasons', 'The six seasons of Bangladesh · weather words · blends st, sp'],
          ['Pets and small animals', 'Cat, frog, snail · blends fr, sn, sl'],
          ['At the playground', 'Jump, swing, slide · end blends mp, nd, st'],
          ['Winter treats', 'Pitha, fog, warm clothes · first short books · year review'],
        ] },
    ],
  },
  {
    id: 'Grade 2', age: '7–8', title: 'Reading with fluency',
    stage: 'Stage 2', cefr: 'Pre-A1 → A1',
    sounds: 'Vowel teams (ai, ee, igh, oa) · split vowels (a-e) · other spellings (ay, ea, ir) · -ed, -ing',
    goals: {
      read:   'Reads vowel teams, split vowels and their other spellings. Reads short texts with speed and expression. Retells, sequences and predicts.',
      write:  'Writes a 5–6 sentence story or recount using and, but, because. Uses question and exclamation marks.',
      listen: 'Follows a 2–3 minute story. Answers why questions. Picks out the key steps in instructions.',
      speak:  'Retells in order (first, next, then, last). Gives reasons with because. Gives a 30-second show-and-tell.',
    },
    terms: [
      { focus: { read: 'Vowel teams ai ee igh oa oo ar or · split vowels a-e i-e o-e u-e', write: 'Joining ideas with and, but', listen: 'Details in a story', speak: 'Describing and comparing two pictures' },
        units: [
          ['Friends and feelings', 'Feeling words · ai, ee'],
          ['Our neighbourhood', 'Shops, park, post office · igh, oa, oo'],
          ['Languages of the world (21 Feb)', 'Hello in many languages · ar, or, a-e, i-e'],
          ['New Year fair', 'Pohela Boishakh · o-e, u-e · speed check'],
        ] },
      { focus: { read: 'Other spellings ay/ai, ea/ee, ow/oa, ir/ur/er · -ed, -ing', write: 'Recount in time order: first, next, then', listen: 'Why questions · how characters feel', speak: 'Retelling a story in order' },
        units: [
          ['Fruits of summer', 'Mango, lychee, jackfruit · describing words · ay, ai'],
          ['Monsoon and rivers', 'Weather report · ea, ee · -ed'],
          ['Sundarbans', 'Tiger, deer, mangroves · ow, oa'],
          ['Games we play', 'Kabaddi, ludo, cricket · rules as instructions · -ing'],
        ] },
      { focus: { read: 'Compound words · don’t, can’t · reading for meaning', write: 'Story with a beginning, middle and end', listen: 'Fact texts: what did you learn?', speak: '30-second show-and-tell using because' },
        units: [
          ['Festivals we share', 'Puja, Eid, Christmas · comparing · compound words'],
          ['Jobs people do', 'Workplaces and tools · don’t, can’t'],
          ['Stories from long ago', 'Folk tales · predicting the ending'],
          ['Victory Day', '16 December · our country · year review'],
        ] },
    ],
  },
  {
    id: 'Grade 3', age: '8–9', title: 'Reading to learn',
    stage: 'Stage 3', cefr: 'A1',
    sounds: 'Syllables · un- re- dis- · -ful -less -ly -ness · homophones',
    goals: {
      read:   'Reads longer stories and fact texts alone. Finds key facts. Makes simple inferences (how does the character feel, and why?).',
      write:  'Writes a paragraph with a topic sentence. Writes instructions, a recount and a simple letter. Checks own spelling.',
      listen: 'Understands short talks and conversations. Gets the main idea and key details.',
      speak:  'Explains how to do something. Gives an opinion with reasons. Talks for about a minute.',
    },
    terms: [
      { focus: { read: 'Syllables · un- re- dis- · fact texts', write: 'Paragraph with a topic sentence', listen: 'Main idea of a short talk', speak: 'Explaining steps: how to make or do something' },
        units: [
          ['From field to plate', 'How rice is grown · process words · un-, re-'],
          ['Amazing animals', 'Fact files · headings · dis-'],
          ['Mother languages (21 Feb)', 'Why 21 February matters · syllables'],
          ['Our country’s birthday', '26 March · then and now · review'],
        ] },
      { focus: { read: '-ful -less -ly -ness · feelings and inference', write: 'Recount in the past tense · a simple letter', listen: 'Conversations: who said what', speak: 'Opinions with reasons' },
        units: [
          ['Water', 'Where water comes from · saving water · -ful, -less'],
          ['Floods and staying safe', 'Monsoon weather · safety steps · -ly'],
          ['Letters and messages', 'Writing to a cousin or pen pal · past tense'],
          ['Healthy me', 'Food groups, sport · -ness · opinions'],
        ] },
      { focus: { read: 'Homophones · -er -est · story vs fact text', write: 'Instructions and a short report', listen: 'Announcements · noting key facts', speak: 'One-minute talk with picture notes' },
        units: [
          ['Rivers of Bangladesh', 'Padma, Meghna, Jamuna · comparing · -er, -est'],
          ['Inventors and ideas', 'Simple machines · writing instructions'],
          ['Old stories, new endings', 'Folk tales · rewriting the ending · homophones'],
          ['Our year', 'Victory Day · one-minute talk · year review'],
        ] },
    ],
  },
  {
    id: 'Grade 4', age: '9–10', title: 'Reading and writing with confidence',
    stage: 'Stage 4', cefr: 'A1 → A2',
    sounds: '-tion, -sion, -ous · silent letters · word roots · dictionary use',
    goals: {
      read:   'Reads chapter books and fact texts. Finds the main idea. Says why the writer wrote it. Compares two texts.',
      write:  'Plans, drafts and edits stories and reports in paragraphs. Uses commas and speech marks.',
      listen: 'Follows longer talks and discussions. Notes key facts. Tells fact from opinion.',
      speak:  'Gives a 1–2 minute talk. Takes turns in a discussion. Argues a simple point with reasons.',
    },
    terms: [
      { focus: { read: 'Word roots · -tion, -sion · main idea', write: 'Plan, draft and edit a story', listen: 'Notes from a short talk', speak: 'Discussion: agreeing and disagreeing politely' },
        units: [
          ['Mystery stories', 'Clues and problems · planning a story'],
          ['World of languages (21 Feb)', 'Fact text · word roots'],
          ['How plants grow', 'Science words · -tion, -sion'],
          ['New Year, then and now', 'Interviewing grandparents · speech marks'],
        ] },
      { focus: { read: 'Fact-text features: headings, captions, glossary · fact vs opinion', write: 'Report in paragraphs', listen: 'Fact or opinion?', speak: 'One-minute talk with a picture or chart' },
        units: [
          ['Cyclones and climate', 'How we prepare · cause and effect · -ous'],
          ['Lives that inspire', 'Short biographies · time order'],
          ['Safe online', 'Passwords, kindness online · silent letters'],
          ['Sport and teamwork', 'Match reports · commas'],
        ] },
      { focus: { read: 'Comparing two texts · why the writer wrote it', write: 'Persuasive letter or poster', listen: 'Interviews and radio-style clips', speak: 'Persuading with reasons (1–2 minutes)' },
        units: [
          ['Travel Bangladesh', 'Cox’s Bazar, Sylhet, Sundarbans · travel brochure'],
          ['Poems and songs', 'Rhythm and rhyme · reading aloud with expression'],
          ['Let’s debate', '“Should we have less homework?” · persuasive writing'],
          ['My year showcase', 'Victory Day · portfolio and presentation'],
        ] },
    ],
  },
  {
    id: 'Grade 5', age: '10–11', title: 'Reading and writing for a purpose',
    stage: 'Stage 5', cefr: 'A2',
    sounds: 'Prefixes and suffixes · -able/-ible · -ance/-ence · Greek and Latin roots',
    goals: {
      read:   'Reads novels and longer fact texts. Sums up a text. Compares points of view and spots how a writer persuades.',
      write:  'Writes stories, reports and arguments in paragraphs. Plans, drafts, edits and proofreads.',
      listen: 'Follows talks, news-style clips and discussions. Notes main points and evidence.',
      speak:  'Gives a 2–3 minute talk. Leads a group discussion. Argues a point with evidence.',
    },
    terms: [
      { focus: { read: 'Novel study: character and plot · word roots', write: 'Story in paragraphs, with dialogue', listen: 'Notes from a talk: main points', speak: 'Book talk: recommending a book (2 minutes)' },
        units: [
          ['Adventure stories', 'Plot, problem, solution · writing dialogue'],
          ['Mother Language Day (21 Feb)', 'Famous speeches and why they matter · Greek and Latin roots'],
          ['Science fair', 'How things work · explanation texts · -able, -ible'],
          ['Our independence (26 March)', 'Timelines and first-hand accounts · interviewing'],
        ] },
      { focus: { read: 'Fact texts: summing up · fact vs opinion', write: 'Report with headings and a conclusion', listen: 'News-style clips: who, what, why', speak: 'Presenting with a chart or picture (2–3 minutes)' },
        units: [
          ['Climate and our coast', 'Cause and effect · report writing · -ance, -ence'],
          ['People who changed Bangladesh', 'Short biographies · time order and summaries'],
          ['Ads and the media', 'How ads persuade · fact or opinion?'],
          ['Monsoon poems', 'Rhythm and imagery · reading aloud'],
        ] },
      { focus: { read: 'Comparing points of view · how writers persuade', write: 'Argument: a point, reasons and evidence', listen: 'Discussions and debates: following each side', speak: 'Debate: arguing a point with evidence' },
        units: [
          ['Space and the stars', 'A fact text and a science-fiction story · comparing'],
          ['Book club', 'Reading a short novel together · summing up chapters'],
          ['Debate club', '“Should every school have a garden?”'],
          ['Ready for Grade 6', 'Victory Day · portfolio · year review'],
        ] },
    ],
  },
];
