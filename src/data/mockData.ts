import type {
  Lesson,
  Worksheet,
  FlashcardSet,
  Translation,
  CurriculumItem,
  AssessmentQuestion,
  OfflineResource,
  Language,
  Teacher
} from '../types';

export const SUPPORTED_LANGUAGES: Language[] = [
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', script: 'Devanagari' },
  { code: 'sat', name: 'Santhali', nativeName: 'ᱥᱟᱱᱛᱟᱲᱤ', script: 'Ol Chiki / Roman' },
  { code: 'hoc', name: 'Ho', nativeName: 'ᱦᱳ', script: 'Varang Kshiti / Roman' },
  { code: 'unr', name: 'Mundari', nativeName: 'मुंडारी', script: 'Bani / Devanagari' },
  { code: 'en', name: 'English', nativeName: 'English', script: 'Latin' },
];

export const DEFAULT_TEACHER: Teacher = {
  id: 'tch-101',
  name: 'Sunita Sharma',
  email: 'sunita.sharma@gov.in',
  school: 'Govt. Primary School, Dumka',
  district: 'Dumka',
  state: 'Jharkhand',
  primaryLanguage: 'hi',
  targetLanguage: 'sat',
  avatar: '👩‍🏫',
};

export const CLASSROOM_EXAMPLES = [
  { hi: 'बच्चों, अपनी किताब खोलो।', sat: '[Prototype] Gidrako, apeyaak puthi jhij pe.' },
  { hi: 'एक से दस तक गिनती गिनो।', sat: '[Prototype] Mit khon gel dhabic lekhaye pe.' },
  { hi: 'इस पेड़ पर कितने सेब हैं?', sat: '[Prototype] Noa dare re tinak seb menaka?' },
  { hi: 'सही उत्तर पर गोल घेरा लगाओ।', sat: '[Prototype] Thik telang re gol ger me.' },
  { hi: 'इस शब्द को जोर से पढ़ो।', sat: '[Prototype] Noa katha do chokte parhao me.' },
  { hi: 'चित्रों का सही नाम से मिलान करो।', sat: '[Prototype] Chitar ko thik nutum songe milao me.' },
  { hi: 'श्यामपट्ट पर देखो।', sat: '[Prototype] Kalo board re nel pe.' },
  { hi: 'सभी बच्चे बैठ जाओ और सुनो।', sat: '[Prototype] Joto gidra durup pe ar anjom pe.' },
];

export const mockTranslations: Translation[] = [
  {
    id: 't1',
    sourceText: 'बच्चों, किताब खोलो।',
    sourceLang: 'hi',
    targetText: 'Gidrako, apeyaak puthi jhij pe.',
    targetLang: 'sat',
    pronunciation: 'Gid-ra-ko, a-pey-aak pu-thi jhij pe',
    timestamp: new Date(Date.now() - 3600000).toISOString(),
    isMock: true,
    category: 'Classroom Instruction'
  },
  {
    id: 't2',
    sourceText: 'आज हम पक्षियों के नाम सीखेंगे।',
    sourceLang: 'hi',
    targetText: 'Tehen abo cheRe koReak nutum ceda.',
    targetLang: 'sat',
    pronunciation: 'Te-hen a-bo che-re ko-re-ak nu-tum ce-da',
    timestamp: new Date(Date.now() - 7200000).toISOString(),
    isMock: true,
    category: 'Lesson Intro'
  },
  {
    id: 't3',
    sourceText: 'पानी पीना है?',
    sourceLang: 'hi',
    targetText: 'Dak nu sana meya?',
    targetLang: 'sat',
    pronunciation: 'Daak nu sa-na mey-a?',
    timestamp: new Date(Date.now() - 10800000).toISOString(),
    isMock: true,
    category: 'Student Care'
  }
];

export const mockLessons: Lesson[] = [
  {
    id: 'l1',
    title: 'Foundational Counting 1 to 10 (गिनती १ से १०)',
    classLevel: 'Class 1',
    subject: 'Numeracy',
    topic: 'Counting & Numbers',
    targetLanguage: 'sat',
    duration: 30,
    learningOutcome: 'FLN-M1.2: Counts up to 10 concrete objects accurately and associates with quantity.',
    difficulty: 'Beginner',
    sections: {
      objective: 'Students will be able to recognize number symbols 1 to 10, count concrete stones/leaves, and pronounce the numbers in both Hindi and Santhali.',
      teacherScript: 'नमस्ते बच्चों! आज हम अपनी उंगलियों और पत्तों की मदद से 1 से 10 तक गिनती सीखेंगे। मेरे साथ बोलिए: एक, दो, तीन, चार, पांच!',
      translatedScript: '[Prototype translation] Johar gidrako! Tehen abo abonak titi katup ar sakam te mit khon gel dhabic lekhabo ceda. In songe menpe: Mit, Bar, Pe, Pon, Mone!',
      studentActivity: 'Take 10 tamarind seeds (इमली के बीज) or pebbles from the math kit. Group them in pairs while counting aloud in Santhali.',
      examples: [
        '1 = Mit (एक / 1)',
        '2 = Bar (दो / 2)',
        '3 = Pe (तीन / 3)',
        '4 = Pon (चार / 4)',
        '5 = Mone (पाँच / 5)'
      ],
      practice: 'Hold up fingers and have students shout the Santhali number name. Then show flashcards for matching.',
      assessment: 'Ask 3 individual students to count out 6 pencils on the teacher table.',
      homework: 'Count the total number of cups or bowls in your kitchen with your parents.'
    },
    createdAt: '2026-08-28T09:00:00.000Z',
    isSavedOffline: true,
    tags: ['FLN', 'NIPUN Bharat', 'Numeracy', 'Class 1']
  },
  {
    id: 'l2',
    title: 'Colors in Nature (प्रकृति के रंग)',
    classLevel: 'Class 2',
    subject: 'Literacy',
    topic: 'Vocabulary & Environment',
    targetLanguage: 'sat',
    duration: 35,
    learningOutcome: 'FLN-L2.4: Identifies and names primary and secondary colors in mother tongue and link language.',
    difficulty: 'Standard',
    sections: {
      objective: 'Children identify red (Arak), green (Hariyar), blue (Lili), and yellow (Sadam/Sasang) in classroom objects and foliage.',
      teacherScript: 'बच्चों, खिड़की के बाहर देखो। वह पत्ता हरा है। यह फूल लाल है। सूरज पीला चमक रहा है।',
      translatedScript: '[Prototype translation] Gidrako, khirki bahre nelpe. Hani sakam do hariyar gea. Noa baha do arak gea. Ber do sasang jhuluk kana.',
      studentActivity: 'Collect 4 natural objects from the school garden (leaf, dry flower, stone, soil) and sort them on a color wheel.',
      examples: [
        'लाल (Red) = Arak (ᱟᱨᱟᱜ)',
        'हरा (Green) = Hariyar (ᱦᱟᱹᱨᱤᱭᱟᱹᱲ)',
        'पीला (Yellow) = Sasang (ᱥᱟᱥᱟᱝ)',
        'सफेद (White) = Ponde (ᱯᱚᱸᱰ)'
      ],
      practice: 'Teacher calls out a color in Hindi, students touch an object in the room and say the Santhali name.',
      assessment: 'Bilingual picture worksheet where students color leaves green and apples red.',
      homework: 'Draw your house and color the roof red and trees green.'
    },
    createdAt: '2026-08-29T11:30:00.000Z',
    isSavedOffline: true,
    tags: ['Literacy', 'Colors', 'Nature']
  },
  {
    id: 'l3',
    title: 'Domestic & Wild Animals (हमारे आसपास के जानवर)',
    classLevel: 'Class 3',
    subject: 'Literacy',
    topic: 'Animals & Habitats',
    targetLanguage: 'sat',
    duration: 40,
    learningOutcome: 'FLN-L3.1: Describes animal sounds, roles, and names in local context.',
    difficulty: 'Standard',
    sections: {
      objective: 'Distinguish between farm/village animals and forest animals with bilingual vocabulary.',
      teacherScript: 'हमारे गांव में गाय दूध देती है, कुत्ता घर की रखवाली करता है। जंगल में हाथी और बाघ रहते हैं।',
      translatedScript: '[Prototype translation] Abonak ato re gai do toi ema, seta do orahe rokhia ya. Bir re hati ar kul ko tahena.',
      studentActivity: 'Animal mime game: One student makes an animal gesture, others identify it in Santhali.',
      examples: [
        'गाय (Cow) = Gai (ᱜᱟᱹᱭ)',
        'कुत्ता (Dog) = Seta (ᱥᱮᱛᱟ)',
        'बकरी (Goat) = Merom (ᱢᱮᱨᱚᱢ)',
        'हाथी (Elephant) = Hati (ᱦᱟᱹᱛᱤ)'
      ],
      practice: 'Flashcard matching between animal sounds and animal illustrations.',
      assessment: 'Identify 4 animal flashcards displayed on the blackboard.',
      homework: 'Ask elders in your family what birds visit your farm early in the morning.'
    },
    createdAt: '2026-08-30T08:15:00.000Z',
    isSavedOffline: false,
    tags: ['Animals', 'Class 3', 'Environmental Studies']
  }
];

export const mockWorksheets: Worksheet[] = [
  {
    id: 'w1',
    title: 'Count & Match the Forest Fruits (फल गिनो और मिलान करो)',
    classLevel: 'Class 1',
    subject: 'Numeracy',
    topic: 'Counting 1-10',
    targetLanguage: 'sat',
    difficulty: 'Beginner',
    createdAt: '2026-08-27T10:00:00.000Z',
    isSavedOffline: true,
    questions: [
      {
        id: 'wq1',
        type: 'Counting',
        instructionSource: 'सेबों की गिनती करो और सही संख्या चुनो।',
        instructionTarget: '[Prototype] Seb ko lekha me ar thik el bachao me.',
        content: '🍎 🍎 🍎 🍎',
        options: ['3 (Pe)', '4 (Pon)', '5 (Mone)'],
        correctAnswer: '4 (Pon)',
        hint: 'गिनें: १, २, ३, ४'
      },
      {
        id: 'wq2',
        type: 'Multiple Choice',
        instructionSource: 'आमों की संख्या पहचानो।',
        instructionTarget: '[Prototype] Aam reak el nel chinhoe me.',
        content: '🥭 🥭 🥭 🥭 🥭 🥭',
        options: ['5 (Mone)', '6 (Turui)', '7 (Eyae)'],
        correctAnswer: '6 (Turui)',
        hint: '6 आम हैं।'
      },
      {
        id: 'wq3',
        type: 'Image identification',
        instructionSource: 'केले का संथाली नाम क्या है?',
        instructionTarget: '[Prototype] Kela reak Santhali nutum do chet kana?',
        content: '🍌 🍌 🍌',
        options: ['Kela / Kera', 'Aam', 'Seb'],
        correctAnswer: 'Kela / Kera',
        hint: 'फल का नाम'
      }
    ]
  },
  {
    id: 'w2',
    title: 'Colors of Classroom Objects (कक्षा की वस्तुएं और रंग)',
    classLevel: 'Class 2',
    subject: 'Literacy',
    topic: 'Colors & Vocabulary',
    targetLanguage: 'sat',
    difficulty: 'Standard',
    createdAt: '2026-08-29T14:20:00.000Z',
    isSavedOffline: true,
    questions: [
      {
        id: 'wq4',
        type: 'Multiple Choice',
        instructionSource: 'पत्ते का रंग क्या होता है?',
        instructionTarget: '[Prototype] Sakam reak rong do chet kana?',
        content: '🍃 Leaf',
        options: ['Arak (लाल)', 'Hariyar (हरा)', 'Sasang (पीला)'],
        correctAnswer: 'Hariyar (हरा)',
        hint: 'पेड़ का पत्ता'
      },
      {
        id: 'wq5',
        type: 'Matching',
        instructionSource: 'सूरज के रंग की पहचान करो।',
        instructionTarget: '[Prototype] Ber reak rong do bachao me.',
        content: '☀️ Sun',
        options: ['Sasang (पीला / Yellow)', 'Lili (नीला / Blue)', 'Hende (काला / Black)'],
        correctAnswer: 'Sasang (पीला / Yellow)',
        hint: 'पीला रंग'
      }
    ]
  },
  {
    id: 'w3',
    title: 'Animal Friends Vocabulary (पशु और उनके नाम)',
    classLevel: 'Class 3',
    subject: 'Literacy',
    topic: 'Animals',
    targetLanguage: 'sat',
    difficulty: 'Standard',
    createdAt: '2026-08-30T04:00:00.000Z',
    isSavedOffline: false,
    questions: [
      {
        id: 'wq6',
        type: 'Multiple Choice',
        instructionSource: 'गाय को संथाली में क्या कहते हैं?',
        instructionTarget: '[Prototype] Gai do Santhali te chet ko mena?',
        content: '🐄 Cow',
        options: ['Gai (ᱜᱟᱹᱭ)', 'Seta (ᱥᱮᱛᱟ)', 'Kul (ᱠᱩᱞ)'],
        correctAnswer: 'Gai (ᱜᱟᱹᱭ)'
      },
      {
        id: 'wq7',
        type: 'Multiple Choice',
        instructionSource: 'कुत्ते का संथाली नाम चुनो।',
        instructionTarget: '[Prototype] Seta reak nutum bachao me.',
        content: '🐕 Dog',
        options: ['Merom', 'Seta', 'Hati'],
        correctAnswer: 'Seta'
      }
    ]
  }
];

export const mockFlashcardSets: FlashcardSet[] = [
  {
    id: 'fs1',
    title: 'Fruits & Berries (फल / Jo-Baha)',
    category: 'Fruits',
    language: 'sat',
    createdAt: '2026-08-25T10:00:00.000Z',
    isSavedOffline: true,
    cards: [
      {
        id: 'fc1',
        emoji: '🍎',
        sourceWord: 'सेब (Seb)',
        targetWord: 'Seb / Apolo (ᱥᱮᱣ)',
        pronunciation: 'Seb',
        englishMeaning: 'Apple',
        exampleSentence: 'Seb do arak gea (सेब लाल है)'
      },
      {
        id: 'fc2',
        emoji: '🥭',
        sourceWord: 'आम (Aam)',
        targetWord: 'Ul (ᱩᱞ)',
        pronunciation: 'Ool',
        englishMeaning: 'Mango',
        exampleSentence: 'Ul do herem gea (आम मीठा है)'
      },
      {
        id: 'fc3',
        emoji: '🍌',
        sourceWord: 'केला (Kela)',
        targetWord: 'Kera / Kela (ᱠᱮᱨᱟ)',
        pronunciation: 'Kay-ra',
        englishMeaning: 'Banana',
        exampleSentence: 'Kera do sasang gea (केला पीला है)'
      },
      {
        id: 'fc4',
        emoji: '🍉',
        sourceWord: 'तरबूज (Tarbooz)',
        targetWord: 'Torbuj (ᱛᱚᱨᱵᱩᱡ)',
        pronunciation: 'Tor-booj',
        englishMeaning: 'Watermelon',
        exampleSentence: 'Torbuj re dak menaka (तरबूज में पानी है)'
      },
      {
        id: 'fc5',
        emoji: '🍇',
        sourceWord: 'अंगूर (Angoor)',
        targetWord: 'Angur (ᱟᱝᱜᱩᱨ)',
        pronunciation: 'Aang-goor',
        englishMeaning: 'Grapes',
        exampleSentence: 'Angur do lili-hende gea'
      }
    ]
  },
  {
    id: 'fs2',
    title: 'Animals of Jharkhand (हमारे जानवर / Jib-Jiyali)',
    category: 'Animals',
    language: 'sat',
    createdAt: '2026-08-26T12:00:00.000Z',
    isSavedOffline: true,
    cards: [
      {
        id: 'fc6',
        emoji: '🐄',
        sourceWord: 'गाय (Gaay)',
        targetWord: 'Gai (ᱜᱟᱹᱭ)',
        pronunciation: 'Guy',
        englishMeaning: 'Cow',
        exampleSentence: 'Gai do toi ema'
      },
      {
        id: 'fc7',
        emoji: '🐕',
        sourceWord: 'कुत्ता (Kutta)',
        targetWord: 'Seta (ᱥᱮᱛᱟ)',
        pronunciation: 'Say-ta',
        englishMeaning: 'Dog',
        exampleSentence: 'Seta do bhao-bhao kana'
      },
      {
        id: 'fc8',
        emoji: '🐐',
        sourceWord: 'बकरी (Bakri)',
        targetWord: 'Merom (ᱢᱮᱨᱚᱢ)',
        pronunciation: 'May-rom',
        englishMeaning: 'Goat',
        exampleSentence: 'Merom ghas jome kana'
      },
      {
        id: 'fc9',
        emoji: '🐘',
        sourceWord: 'हाथी (Haathi)',
        targetWord: 'Hati (ᱦᱟᱹᱛᱤ)',
        pronunciation: 'Haa-ti',
        englishMeaning: 'Elephant',
        exampleSentence: 'Hati do marang janwar kana'
      },
      {
        id: 'fc10',
        emoji: '🐅',
        sourceWord: 'बाघ (Baagh)',
        targetWord: 'Kul / Tarup (ᱠᱩᱞ)',
        pronunciation: 'Kool',
        englishMeaning: 'Tiger',
        exampleSentence: 'Kul do bir re tahena'
      }
    ]
  },
  {
    id: 'fs3',
    title: 'Numbers 1-10 (गिनती / Lekha)',
    category: 'Numbers',
    language: 'sat',
    createdAt: '2026-08-27T08:00:00.000Z',
    isSavedOffline: true,
    cards: [
      { id: 'fc11', emoji: '1️⃣', sourceWord: 'एक (1)', targetWord: 'Mit (ᱢᱤᱫ)', pronunciation: 'Meet', englishMeaning: 'One' },
      { id: 'fc12', emoji: '2️⃣', sourceWord: 'दो (2)', targetWord: 'Bar (ᱵᱟᱨ)', pronunciation: 'Baar', englishMeaning: 'Two' },
      { id: 'fc13', emoji: '3️⃣', sourceWord: 'तीन (3)', targetWord: 'Pe (ᱯᱮ)', pronunciation: 'Pay', englishMeaning: 'Three' },
      { id: 'fc14', emoji: '4️⃣', sourceWord: 'चार (4)', targetWord: 'Pon (ᱯᱩᱱ)', pronunciation: 'Pone', englishMeaning: 'Four' },
      { id: 'fc15', emoji: '5️⃣', sourceWord: 'पाँच (5)', targetWord: 'Mone (ᱢᱚᱬᱮ)', pronunciation: 'Mon-ye', englishMeaning: 'Five' },
      { id: 'fc16', emoji: '6️⃣', sourceWord: 'छह (6)', targetWord: 'Turui (ᱛᱩᱨᱩᱭ)', pronunciation: 'Too-roo-ee', englishMeaning: 'Six' },
      { id: 'fc17', emoji: '7️⃣', sourceWord: 'सात (7)', targetWord: 'Eyae (ᱮᱭᱟᱭ)', pronunciation: 'Ay-yaay', englishMeaning: 'Seven' },
      { id: 'fc18', emoji: '8️⃣', sourceWord: 'आठ (8)', targetWord: 'Iral (ᱤᱨᱟᱹᱞ)', pronunciation: 'Ee-raal', englishMeaning: 'Eight' },
      { id: 'fc19', emoji: '9️⃣', sourceWord: 'नौ (9)', targetWord: 'Are (ᱟᱨᱮ)', pronunciation: 'Aah-ray', englishMeaning: 'Nine' },
      { id: 'fc20', emoji: '🔟', sourceWord: 'दस (10)', targetWord: 'Gel (ᱜᱮᱞ)', pronunciation: 'Gayl', englishMeaning: 'Ten' },
    ]
  }
];

export const mockCurriculum: CurriculumItem[] = [
  {
    id: 'c1',
    title: 'Pre-Number Concepts & One-to-One Correspondence',
    classLevel: 'Class 1',
    subject: 'Numeracy',
    competencyCode: 'FLN-NUM-01',
    learningOutcome: 'Understands concepts of more/less, big/small, matching concrete objects one-to-one.',
    topic: 'Spatial Sense & Comparison',
    language: 'sat',
    duration: 30,
    activity: 'Use sticks (kathi) and pebbles (dhiri) to compare piles. Bilingual prompts: "Tinak menaka?" vs "Kitne hain?"',
    suggestedResources: ['Stones Math Kit', 'Flashcard Set: Numbers 1-10', 'Worksheet: Counting Forest Fruits']
  },
  {
    id: 'c2',
    title: 'Phonological Awareness in Mother Tongue (ध्वनि बोध)',
    classLevel: 'Class 1',
    subject: 'Literacy',
    competencyCode: 'FLN-LIT-02',
    learningOutcome: 'Identifies initial sounds of common words in Santhali and links them with Devanagari/Ol Chiki symbols.',
    topic: 'Letter Sound Recognition',
    language: 'sat',
    duration: 35,
    activity: 'Sound clapping game for sounds like /U/ in Ul (आम) and /S/ in Seta (कुत्ता).',
    suggestedResources: ['Oral Flashcards', 'Rhyme Audio: Ato Re Gidra']
  },
  {
    id: 'c3',
    title: 'Simple Addition using Daily Life Situations (जोड़ की अवधारणा)',
    classLevel: 'Class 2',
    subject: 'Numeracy',
    competencyCode: 'FLN-NUM-05',
    learningOutcome: 'Combines two groups of objects up to sum 20 and explains mathematical thinking.',
    topic: 'Addition 1-20',
    language: 'sat',
    duration: 40,
    activity: 'Story problem: "Babul had 3 mahua fruits, Marang gave him 2 more. Tinak huyena?"',
    suggestedResources: ['Addition Bead Strings', 'Bilingual Story Card 4']
  },
  {
    id: 'c4',
    title: 'Oral Expression and Story Telling (मौखिक अभिव्यक्ति)',
    classLevel: 'Class 2',
    subject: 'Literacy',
    competencyCode: 'FLN-LIT-08',
    learningOutcome: 'Narrates simple 3-4 sentence stories about daily routine and festival experiences.',
    topic: 'Story Telling & Narrative',
    language: 'sat',
    duration: 30,
    activity: 'Sohrai festival storytelling in mother tongue, teacher summarizes key nouns in Hindi.',
    suggestedResources: ['Sohrai Picture Chart', 'Bilingual Vocabulary Board']
  },
  {
    id: 'c5',
    title: 'Measurement using Non-Standard Units (लंबाई और वजन)',
    classLevel: 'Class 3',
    subject: 'Numeracy',
    competencyCode: 'FLN-NUM-11',
    learningOutcome: 'Estimates and measures classroom desks, books using hand spans (bita) and footsteps.',
    topic: 'Measurement',
    language: 'sat',
    duration: 45,
    activity: 'Measuring classroom bench in hand spans (Bita). Record in bilingual chart.',
    suggestedResources: ['Measurement Chart', 'Handprint cutouts']
  }
];

export const mockAssessments: AssessmentQuestion[] = [
  {
    id: 'aq1',
    classLevel: 'Class 1',
    subject: 'Numeracy',
    promptHindi: 'इस चित्र में कुल कितने फल हैं? सही संख्या चुनिए।',
    promptSanthali: '[Prototype] Noa chitar re tinak jo menaka? Thik el bachao me.',
    visualContent: '🍎 🍎 🍎 🍎 🍎',
    options: ['4 (Pon / चार)', '5 (Mone / पाँच)', '6 (Turui / छह)', '7 (Eyae / सात)'],
    correctAnswer: '5 (Mone / पाँच)',
    explanation: 'यहाँ 5 सेब हैं। संथाली में 5 को "Mone" (ᱢᱚᱬᱮ) कहते हैं।'
  },
  {
    id: 'aq2',
    classLevel: 'Class 1',
    subject: 'Literacy',
    promptHindi: 'इस जानवर का संथाली नाम क्या है?',
    promptSanthali: '[Prototype] Noa janwar reak Santhali nutum do chet kana?',
    visualContent: '🐄 Cow / गाय',
    options: ['Seta (कुत्ता)', 'Gai (गाय)', 'Merom (बकरी)', 'Hati (हाथी)'],
    correctAnswer: 'Gai (गाय)',
    explanation: 'गाय को संथाली में Gai (ᱜᱟᱹᱭ) कहा जाता है।'
  },
  {
    id: 'aq3',
    classLevel: 'Class 2',
    subject: 'Numeracy',
    promptHindi: '३ आम + २ आम = कुल कितने आम?',
    promptSanthali: '[Prototype] 3 Ul + 2 Ul = Tinak Ul huyena?',
    visualContent: '🥭🥭🥭 + 🥭🥭',
    options: ['4 (Pon)', '5 (Mone)', '6 (Turui)', '7 (Eyae)'],
    correctAnswer: '5 (Mone)',
    explanation: '3 + 2 = 5 (Mone / पाँच आम)।'
  },
  {
    id: 'aq4',
    classLevel: 'Class 2',
    subject: 'Literacy',
    promptHindi: 'पेड़ के पत्ते का प्राकृतिक रंग कैसा होता है?',
    promptSanthali: '[Prototype] Dare sakam reak rong do chet leka tahena?',
    visualContent: '🍃 Fresh Spring Leaf',
    options: ['Arak (लाल / Red)', 'Hariyar (हरा / Green)', 'Sasang (पीला / Yellow)', 'Hende (काला / Black)'],
    correctAnswer: 'Hariyar (हरा / Green)',
    explanation: 'पत्ते का रंग हरा (Hariyar) होता है।'
  },
  {
    id: 'aq5',
    classLevel: 'Class 3',
    subject: 'Numeracy',
    promptHindi: '१० में से २ घटाने पर कितने बचते हैं?',
    promptSanthali: '[Prototype] 10 khon 2 oco lekhado tinak sareka?',
    visualContent: '🔟 ➖ 2️⃣',
    options: ['7 (Eyae)', '8 (Iral)', '9 (Are)', '6 (Turui)'],
    correctAnswer: '8 (Iral)',
    explanation: '10 - 2 = 8. संथाली में आठ को "Iral" (ᱤᱨᱟᱹᱞ) कहते हैं।'
  }
];

export const mockOfflineResources: OfflineResource[] = [
  {
    id: 'off-1',
    type: 'lesson',
    title: 'Foundational Counting 1 to 10 (गिनती १ से १०)',
    sizeKb: 142,
    downloadedAt: '2026-08-29T10:30:00.000Z',
    itemCount: 1
  },
  {
    id: 'off-2',
    type: 'lesson',
    title: 'Colors in Nature (प्रकृति के रंग)',
    sizeKb: 128,
    downloadedAt: '2026-08-29T10:30:00.000Z',
    itemCount: 1
  },
  {
    id: 'off-3',
    type: 'worksheet',
    title: 'Count & Match Forest Fruits (3 Worksheets bundle)',
    sizeKb: 340,
    downloadedAt: '2026-08-29T10:31:00.000Z',
    itemCount: 3
  },
  {
    id: 'off-4',
    type: 'flashcardSet',
    title: 'Fruits & Animals Audio Flashcard Pack (15 Cards)',
    sizeKb: 890,
    downloadedAt: '2026-08-29T10:32:00.000Z',
    itemCount: 15
  },
  {
    id: 'off-5',
    type: 'dictionary',
    title: 'Hindi-Santhali Core Classroom Vocabulary (500+ Words)',
    sizeKb: 1250,
    downloadedAt: '2026-08-29T10:33:00.000Z',
    itemCount: 520
  }
];
