export type SupportedLanguage = 'hi' | 'sat' | 'hoc' | 'unr' | 'en';

export interface Language {
  code: SupportedLanguage;
  name: string;
  nativeName: string;
  script: string;
}

export interface Teacher {
  id: string;
  name: string;
  email: string;
  school: string;
  district: string;
  state: string;
  primaryLanguage: SupportedLanguage;
  targetLanguage: SupportedLanguage;
  avatar?: string;
}

export interface Translation {
  id: string;
  sourceText: string;
  sourceLang: SupportedLanguage;
  targetText: string;
  targetLang: SupportedLanguage;
  pronunciation?: string;
  timestamp: string;
  isMock: boolean;
  category?: string;
}

export interface LessonSection {
  objective: string;
  teacherScript: string;
  translatedScript: string;
  studentActivity: string;
  examples: string[];
  practice: string;
  assessment: string;
  homework: string;
}

export interface Lesson {
  id: string;
  title: string;
  classLevel: string;
  subject: string;
  topic: string;
  targetLanguage: SupportedLanguage;
  duration: number; // in minutes
  learningOutcome: string;
  difficulty: 'Beginner' | 'Standard' | 'Advanced';
  sections: LessonSection;
  createdAt: string;
  isSavedOffline: boolean;
  tags?: string[];
}

export interface WorksheetQuestion {
  id: string;
  type: 'Multiple Choice' | 'Counting' | 'Matching' | 'Fill in the blanks' | 'Circle the answer' | 'Image identification';
  instructionSource: string; // e.g. Hindi
  instructionTarget: string; // e.g. Santhali
  content: string; // Could contain emojis or text
  options?: string[];
  correctAnswer: string;
  hint?: string;
}

export interface Worksheet {
  id: string;
  title: string;
  classLevel: string;
  subject: string;
  topic: string;
  targetLanguage: SupportedLanguage;
  difficulty: 'Beginner' | 'Standard' | 'Advanced';
  questions: WorksheetQuestion[];
  createdAt: string;
  isSavedOffline: boolean;
}

export interface Flashcard {
  id: string;
  emoji: string;
  sourceWord: string; // Hindi
  targetWord: string; // Santhali
  pronunciation?: string;
  englishMeaning?: string;
  exampleSentence?: string;
}

export interface FlashcardSet {
  id: string;
  title: string;
  category: 'Animals' | 'Fruits' | 'Vegetables' | 'Numbers' | 'Colors' | 'Shapes' | 'Body Parts' | 'Classroom Objects' | 'Nature';
  language: SupportedLanguage;
  cards: Flashcard[];
  createdAt: string;
  isSavedOffline: boolean;
}

export interface CurriculumItem {
  id: string;
  title: string;
  classLevel: string;
  subject: string;
  competencyCode: string;
  learningOutcome: string;
  topic: string;
  language: SupportedLanguage;
  duration: number;
  activity: string;
  suggestedResources: string[];
}

export interface AssessmentQuestion {
  id: string;
  classLevel: string;
  subject: string;
  promptHindi: string;
  promptSanthali: string;
  visualContent: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface OfflineResource {
  id: string;
  type: 'lesson' | 'worksheet' | 'flashcardSet' | 'audio' | 'dictionary';
  title: string;
  sizeKb: number;
  downloadedAt: string;
  itemCount?: number;
}
