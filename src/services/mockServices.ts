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
import { apiClient } from './apiClient';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const translationService = {
  async translate(text: string, from: SupportedLanguage = 'hi', to: SupportedLanguage = 'sat'): Promise<Translation> {
    try {
      const res = await apiClient.translate(text, from, to);
      return res;
    } catch (err) {
      console.warn('Backend translation failed, falling back to local dataset:', err);
      await delay(400);

      // Check known examples first
      const matched = CLASSROOM_EXAMPLES.find((ex) => ex.hi.includes(text) || text.includes(ex.hi));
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

      return {
        id: 'trans-' + Date.now(),
        sourceText: text,
        sourceLang: from,
        targetText: target,
        targetLang: to,
        timestamp: new Date().toISOString(),
        isMock: true,
        category: 'General Teaching',
      };
    }
  },

  async getRecentTranslations(): Promise<Translation[]> {
    return [...mockTranslations];
  },
};

export const lessonService = {
  async getLessons(): Promise<Lesson[]> {
    try {
      const backendLessons = await apiClient.getLessons();
      if (backendLessons && backendLessons.length > 0) {
        return backendLessons;
      }
    } catch (err) {
      console.warn('Backend lessons failed, falling back to local dataset:', err);
    }
    await delay(200);
    return [...mockLessons];
  },

  async getLessonById(id: string): Promise<Lesson | undefined> {
    try {
      const backendLesson = await apiClient.getLessonById(id);
      if (backendLesson) return backendLesson;
    } catch (err) {
      console.warn('Backend getLessonById failed, falling back:', err);
    }
    await delay(150);
    return mockLessons.find((l) => l.id === id);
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
    try {
      const newLesson = await apiClient.createLesson(input);
      mockLessons.unshift(newLesson);
      return newLesson;
    } catch (err) {
      console.warn('Backend createLesson failed, falling back to local generation:', err);
      await delay(800);

      const fallbackLesson: Lesson = {
        id: 'l-' + Date.now(),
        title: `${input.topic} (${input.subject} - ${input.classLevel})`,
        classLevel: input.classLevel,
        subject: input.subject,
        topic: input.topic,
        targetLanguage: input.targetLanguage,
        duration: input.duration || 30,
        learningOutcome:
          input.learningOutcome ||
          `FLN-${input.subject.slice(0, 3).toUpperCase()}: Master core concepts of ${input.topic} through multilingual exploration.`,
        difficulty: input.difficulty,
        sections: {
          objective: `Students will understand ${input.topic} using concrete examples, visual props, and mother-tongue bridge vocabulary.`,
          teacherScript: `नमस्ते बच्चों! आज हम ${input.topic} के बारे में बहुत मजेदार तरीके से सीखेंगे। ध्यान से सुनिए और मेरे साथ बोलिए।`,
          translatedScript: `[Prototype translation] Johar gidrako! Tehen abo ${input.topic} reak katha ceda. In sala rorpe ar chitar nelpe.`,
          studentActivity: `Hands-on activity: Group work using classroom flashcards and seeds/sticks to practice ${input.topic} in pairs.`,
          examples: [
            `Key concept 1: Introduction to ${input.topic}`,
            `Key concept 2: Mother-tongue term comparison`,
            `Key concept 3: Daily life application in Jharkhand village context`,
          ],
          practice: `Guided practice where teacher provides Hindi cue and children respond with Santhali terms.`,
          assessment: `Oral check: Call 2 student pairs to demonstrate understanding in Santhali.`,
          homework: `Share today's ${input.topic} lesson story with family members at home.`,
        },
        createdAt: new Date().toISOString(),
        isSavedOffline: false,
        tags: ['AI Generated', input.classLevel, input.subject],
      };

      mockLessons.unshift(fallbackLesson);
      return fallbackLesson;
    }
  },

  async deleteLesson(id: string): Promise<boolean> {
    try {
      await apiClient.deleteLesson(id);
    } catch (err) {
      console.warn('Backend deleteLesson failed:', err);
    }
    const idx = mockLessons.findIndex((l) => l.id === id);
    if (idx !== -1) {
      mockLessons.splice(idx, 1);
    }
    return true;
  },

  async toggleOffline(id: string): Promise<boolean> {
    await delay(150);
    const lesson = mockLessons.find((l) => l.id === id);
    if (lesson) {
      lesson.isSavedOffline = !lesson.isSavedOffline;
      return lesson.isSavedOffline;
    }
    return false;
  },
};

export const worksheetService = {
  async getWorksheets(): Promise<Worksheet[]> {
    try {
      const backendWorksheets = await apiClient.getWorksheets();
      if (backendWorksheets && backendWorksheets.length > 0) {
        return backendWorksheets;
      }
    } catch (err) {
      console.warn('Backend getWorksheets failed, falling back to local dataset:', err);
    }
    await delay(200);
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
    try {
      const newWs = await apiClient.createWorksheet(input);
      mockWorksheets.unshift(newWs);
      return newWs;
    } catch (err) {
      console.warn('Backend createWorksheet failed, falling back:', err);
      await delay(800);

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
          hint: `Hint for Question ${i}`,
        });
      }

      const fallbackWs: Worksheet = {
        id: 'w-' + Date.now(),
        title: `Bilingual Worksheet: ${input.topic}`,
        classLevel: input.classLevel,
        subject: input.subject,
        topic: input.topic,
        targetLanguage: input.targetLanguage,
        difficulty: input.difficulty,
        questions,
        createdAt: new Date().toISOString(),
        isSavedOffline: false,
      };

      mockWorksheets.unshift(fallbackWs);
      return fallbackWs;
    }
  },

  async deleteWorksheet(id: string): Promise<boolean> {
    try {
      await apiClient.deleteWorksheet(id);
    } catch (err) {
      console.warn('Backend deleteWorksheet failed:', err);
    }
    const idx = mockWorksheets.findIndex((w) => w.id === id);
    if (idx !== -1) {
      mockWorksheets.splice(idx, 1);
    }
    return true;
  },
};

export const flashcardService = {
  async getFlashcardSets(): Promise<FlashcardSet[]> {
    try {
      const backendSets = await apiClient.getFlashcardSets();
      if (backendSets && backendSets.length > 0) {
        return backendSets;
      }
    } catch (err) {
      console.warn('Backend getFlashcardSets failed, falling back:', err);
    }
    await delay(200);
    return [...mockFlashcardSets];
  },

  async createFlashcardSet(
    category: any,
    language: SupportedLanguage = 'sat',
    count: number = 5
  ): Promise<FlashcardSet> {
    try {
      const newSet = await apiClient.createFlashcardSet(category, language, count);
      mockFlashcardSets.unshift(newSet);
      return newSet;
    } catch (err) {
      console.warn('Backend createFlashcardSet failed, falling back:', err);
      await delay(600);

      const sampleCards = [
        { id: 'fc-new-1', emoji: '🌳', sourceWord: 'पेड़ (Ped)', targetWord: 'Dare (ᱫᱟᱨᱮ)', pronunciation: 'Daa-ray', englishMeaning: 'Tree' },
        { id: 'fc-new-2', emoji: '💧', sourceWord: 'पानी (Paani)', targetWord: 'Dak (ᱫᱟᱜ)', pronunciation: 'Daak', englishMeaning: 'Water' },
        { id: 'fc-new-3', emoji: '☀️', sourceWord: 'सूरज (Sooraj)', targetWord: 'Ber / Sing (ᱥᱤᱧ)', pronunciation: 'Sing', englishMeaning: 'Sun' },
        { id: 'fc-new-4', emoji: '🌙', sourceWord: 'चाँद (Chaand)', targetWord: 'Chando (ᱪᱟᱸᱫᱚ)', pronunciation: 'Chaan-do', englishMeaning: 'Moon' },
        { id: 'fc-new-5', emoji: '🌸', sourceWord: 'फूल (Phool)', targetWord: 'Baha (ᱵᱟᱦᱟ)', pronunciation: 'Baa-haa', englishMeaning: 'Flower' },
      ];

      const fallbackSet: FlashcardSet = {
        id: 'fs-' + Date.now(),
        title: `${category} Learning Cards (${language.toUpperCase()})`,
        category,
        language,
        cards: sampleCards.slice(0, count),
        createdAt: new Date().toISOString(),
        isSavedOffline: true,
      };

      mockFlashcardSets.unshift(fallbackSet);
      return fallbackSet;
    }
  },
};

export const curriculumService = {
  async getCurriculum(): Promise<CurriculumItem[]> {
    try {
      const backendCurriculum = await apiClient.getCurriculum();
      if (backendCurriculum && backendCurriculum.length > 0) {
        return backendCurriculum;
      }
    } catch (err) {
      console.warn('Backend getCurriculum failed, falling back:', err);
    }
    await delay(200);
    return [...mockCurriculum];
  },
};

export const assessmentService = {
  async getQuestions(): Promise<AssessmentQuestion[]> {
    try {
      const backendAssessments = await apiClient.getAssessments();
      if (backendAssessments && backendAssessments.length > 0) {
        return backendAssessments;
      }
    } catch (err) {
      console.warn('Backend getAssessments failed, falling back:', err);
    }
    await delay(200);
    return [...mockAssessments];
  },
};

export const offlineService = {
  async getOfflineResources(): Promise<OfflineResource[]> {
    try {
      const backendManifest = await apiClient.getOfflineManifest();
      if (backendManifest && backendManifest.length > 0) {
        return backendManifest;
      }
    } catch (err) {
      console.warn('Backend offline manifest failed, falling back:', err);
    }
    await delay(150);
    return [...mockOfflineResources];
  },

  async syncAll(): Promise<{ syncedItems: number; durationMs: number }> {
    await delay(1200);
    return { syncedItems: 18, durationMs: 1200 };
  },
};
