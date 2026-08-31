import type {
  Lesson,
  Worksheet,
  FlashcardSet,
  Translation,
  CurriculumItem,
  AssessmentQuestion,
  OfflineResource,
  SupportedLanguage
} from '../types';
import {
  mockLessons,
  mockWorksheets,
  mockFlashcardSets,
  mockTranslations,
  mockCurriculum,
  mockAssessments,
  mockOfflineResources,
  CLASSROOM_EXAMPLES
} from '../data/mockData';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const translationService = {
  async translate(text: string, from: SupportedLanguage = 'hi', to: SupportedLanguage = 'sat'): Promise<Translation> {
    await delay(600);
    
    // Check known examples first
    const matched = CLASSROOM_EXAMPLES.find(ex => ex.hi.includes(text) || text.includes(ex.hi));
    let target = '';
    
    if (matched) {
      target = matched.sat;
    } else if (text.includes('नमस्ते') || text.includes('hello')) {
      target = 'Johar! Gidrako ape chet leka menakpea?';
    } else if (text.includes('पानी') || text.includes('water')) {
      target = 'Dak nu sana meya? (Do you want water?)';
    } else if (text.includes('किताब') || text.includes('book')) {
      target = 'Apeyaak puthi jhij pe ar nel pe.';
    } else {
      target = `[Prototype translation — requires native-speaker validation] ${text} (Santhali: Gidrako songe katha me)`;
    }

    const newTrans: Translation = {
      id: 'trans-' + Date.now(),
      sourceText: text,
      sourceLang: from,
      targetText: target,
      targetLang: to,
      timestamp: new Date().toISOString(),
      isMock: true,
      category: 'General Teaching'
    };

    return newTrans;
  },

  async getRecentTranslations(): Promise<Translation[]> {
    await delay(200);
    return [...mockTranslations];
  }
};

export const lessonService = {
  async getLessons(): Promise<Lesson[]> {
    await delay(300);
    return [...mockLessons];
  },

  async getLessonById(id: string): Promise<Lesson | undefined> {
    await delay(200);
    return mockLessons.find(l => l.id === id);
  },

  async createLesson(input: {
    classLevel: string;
    subject: string;
    topic: string;
    targetLanguage: SupportedLanguage;
    difficulty: 'Beginner' | 'Standard' | 'Advanced';
    duration: number;
    learningOutcome?: string;
  }): Promise<Lesson> {
    await delay(1200); // realistic AI simulation
    
    const newLesson: Lesson = {
      id: 'l-' + Date.now(),
      title: `${input.topic} (${input.subject} - ${input.classLevel})`,
      classLevel: input.classLevel,
      subject: input.subject,
      topic: input.topic,
      targetLanguage: input.targetLanguage,
      duration: input.duration || 30,
      learningOutcome: input.learningOutcome || `FLN-${input.subject.slice(0, 3).toUpperCase()}: Master core concepts of ${input.topic} through multilingual exploration.`,
      difficulty: input.difficulty,
      sections: {
        objective: `Students will understand ${input.topic} using concrete examples, visual props, and mother-tongue bridge vocabulary.`,
        teacherScript: `नमस्ते बच्चों! आज हम ${input.topic} के बारे में बहुत मजेदार तरीके से सीखेंगे। ध्यान से सुनिए और मेरे साथ बोलिए।`,
        translatedScript: `[Prototype translation] Johar gidrako! Tehen abo ${input.topic} reak katha ceda. In sala rorpe ar chitar nelpe.`,
        studentActivity: `Hands-on activity: Group work using classroom flashcards and seeds/sticks to practice ${input.topic} in pairs.`,
        examples: [
          `Key concept 1: Introduction to ${input.topic}`,
          `Key concept 2: Mother-tongue term comparison`,
          `Key concept 3: Daily life application in Jharkhand village context`
        ],
        practice: `Guided practice where teacher provides Hindi cue and children respond with Santhali terms.`,
        assessment: `Oral check: Call 2 student pairs to demonstrate understanding in Santhali.`,
        homework: `Share today's ${input.topic} lesson story with family members at home.`
      },
      createdAt: new Date().toISOString(),
      isSavedOffline: false,
      tags: ['AI Generated', input.classLevel, input.subject]
    };

    mockLessons.unshift(newLesson);
    return newLesson;
  },

  async deleteLesson(id: string): Promise<boolean> {
    await delay(200);
    const idx = mockLessons.findIndex(l => l.id === id);
    if (idx !== -1) {
      mockLessons.splice(idx, 1);
      return true;
    }
    return false;
  },

  async toggleOffline(id: string): Promise<boolean> {
    await delay(150);
    const lesson = mockLessons.find(l => l.id === id);
    if (lesson) {
      lesson.isSavedOffline = !lesson.isSavedOffline;
      return lesson.isSavedOffline;
    }
    return false;
  }
};

export const worksheetService = {
  async getWorksheets(): Promise<Worksheet[]> {
    await delay(300);
    return [...mockWorksheets];
  },

  async createWorksheet(input: {
    classLevel: string;
    subject: string;
    topic: string;
    targetLanguage: SupportedLanguage;
    difficulty: 'Beginner' | 'Standard' | 'Advanced';
    numQuestions?: number;
    questionTypes?: string[];
  }): Promise<Worksheet> {
    await delay(1400);

    const count = input.numQuestions || 3;
    const questions = [];

    for (let i = 1; i <= count; i++) {
      questions.push({
        id: `wq-gen-${Date.now()}-${i}`,
        type: (i === 1 ? 'Counting' : i === 2 ? 'Multiple Choice' : 'Image identification') as any,
        instructionSource: `प्रश्न ${i}: ${input.topic} से संबंधित सही उत्तर चुनिए।`,
        instructionTarget: `[Prototype] Kuli ${i}: ${input.topic} reak thik telang bachao me.`,
        content: i === 1 ? '🍎 🍎 🍎 🍎 🍎' : i === 2 ? '🌿 🌿 🌿' : '☀️ ☀️',
        options: [`Option A (${i})`, `Option B (${i + 2})`, `Option C (${i + 4})`],
        correctAnswer: `Option A (${i})`,
        hint: `Hint for Question ${i}`
      });
    }

    const newWs: Worksheet = {
      id: 'w-' + Date.now(),
      title: `Bilingual Worksheet: ${input.topic}`,
      classLevel: input.classLevel,
      subject: input.subject,
      topic: input.topic,
      targetLanguage: input.targetLanguage,
      difficulty: input.difficulty,
      questions,
      createdAt: new Date().toISOString(),
      isSavedOffline: false
    };

    mockWorksheets.unshift(newWs);
    return newWs;
  },

  async deleteWorksheet(id: string): Promise<boolean> {
    await delay(200);
    const idx = mockWorksheets.findIndex(w => w.id === id);
    if (idx !== -1) {
      mockWorksheets.splice(idx, 1);
      return true;
    }
    return false;
  }
};

export const flashcardService = {
  async getFlashcardSets(): Promise<FlashcardSet[]> {
    await delay(300);
    return [...mockFlashcardSets];
  },

  async createFlashcardSet(category: any, language: SupportedLanguage = 'sat', count: number = 5): Promise<FlashcardSet> {
    await delay(1000);
    
    const sampleCards = [
      { id: 'fc-new-1', emoji: '🌳', sourceWord: 'पेड़ (Ped)', targetWord: 'Dare (ᱫᱟᱨᱮ)', pronunciation: 'Daa-ray', englishMeaning: 'Tree' },
      { id: 'fc-new-2', emoji: '💧', sourceWord: 'पानी (Paani)', targetWord: 'Dak (ᱫᱟᱜ)', pronunciation: 'Daak', englishMeaning: 'Water' },
      { id: 'fc-new-3', emoji: '☀️', sourceWord: 'सूरज (Sooraj)', targetWord: 'Ber / Sing (ᱥᱤᱧ)', pronunciation: 'Sing', englishMeaning: 'Sun' },
      { id: 'fc-new-4', emoji: '🌙', sourceWord: 'चाँद (Chaand)', targetWord: 'Chando (ᱪᱟᱸᱫᱚ)', pronunciation: 'Chaan-do', englishMeaning: 'Moon' },
      { id: 'fc-new-5', emoji: '🌸', sourceWord: 'फूल (Phool)', targetWord: 'Baha (ᱵᱟᱦᱟ)', pronunciation: 'Baa-haa', englishMeaning: 'Flower' },
    ];

    const newSet: FlashcardSet = {
      id: 'fs-' + Date.now(),
      title: `${category} Learning Cards (${language.toUpperCase()})`,
      category,
      language,
      cards: sampleCards.slice(0, count),
      createdAt: new Date().toISOString(),
      isSavedOffline: true
    };

    mockFlashcardSets.unshift(newSet);
    return newSet;
  }
};

export const curriculumService = {
  async getCurriculum(): Promise<CurriculumItem[]> {
    await delay(300);
    return [...mockCurriculum];
  }
};

export const assessmentService = {
  async getQuestions(): Promise<AssessmentQuestion[]> {
    await delay(300);
    return [...mockAssessments];
  }
};

export const offlineService = {
  async getOfflineResources(): Promise<OfflineResource[]> {
    await delay(200);
    return [...mockOfflineResources];
  },

  async syncAll(): Promise<{ syncedItems: number; durationMs: number }> {
    await delay(2000);
    return { syncedItems: 18, durationMs: 2000 };
  }
};
