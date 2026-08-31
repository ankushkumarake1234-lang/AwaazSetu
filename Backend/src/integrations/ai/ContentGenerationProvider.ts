export interface LessonGenerationRequest {
  classLevel: number;
  subject: string;
  topic: string;
  targetLanguage: string;
  duration: number;
  learningOutcome: string;
}

export interface WorksheetGenerationRequest {
  classLevel: number;
  subject: string;
  topic: string;
  targetLanguage: string;
  difficulty: string;
  numberOfQuestions: number;
}

export interface FlashcardGenerationRequest {
  category: string;
  language: string;
  count: number;
}

export interface AssessmentGenerationRequest {
  classLevel: number;
  subject: string;
  learningOutcome: string;
  language: string;
}

export interface ContentGenerationProvider {
  generateLesson(request: LessonGenerationRequest): Promise<any>;
  generateWorksheet(request: WorksheetGenerationRequest): Promise<any>;
  generateFlashcards(request: FlashcardGenerationRequest): Promise<any>;
  generateAssessment(request: AssessmentGenerationRequest): Promise<any>;
}
