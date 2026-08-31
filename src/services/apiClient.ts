import type {
  Lesson,
  Worksheet,
  FlashcardSet,
  Translation,
  CurriculumItem,
  AssessmentQuestion,
  OfflineResource,
  SupportedLanguage,
  Teacher
} from '../types';

const API_BASE_URL = '/api';

class ApiClient {
  private getToken(): string | null {
    try {
      return localStorage.getItem('auth_token');
    } catch {
      return null;
    }
  }

  public setToken(token: string) {
    try {
      localStorage.setItem('auth_token', token);
    } catch {
      // ignore
    }
  }

  public clearToken() {
    try {
      localStorage.removeItem('auth_token');
    } catch {
      // ignore
    }
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(options.headers as Record<string, string>),
    };

    const token = this.getToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const config: RequestInit = {
      ...options,
      headers,
    };

    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      const errorMsg = data?.error?.message || data?.message || `HTTP Error ${response.status}`;
      throw new Error(errorMsg);
    }

    return data;
  }

  // --- Auth APIs ---
  async login(email: string, password: string): Promise<{ user: any; token: string }> {
    const res = await this.request<{ success: boolean; data: { user: any; token: string } }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    if (res.data?.token) {
      this.setToken(res.data.token);
    }
    return res.data;
  }

  async register(userData: any): Promise<{ user: any; token: string }> {
    const res = await this.request<{ success: boolean; data: { user: any; token: string } }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
    if (res.data?.token) {
      this.setToken(res.data.token);
    }
    return res.data;
  }

  async getMe(): Promise<Teacher> {
    const res = await this.request<{ success: boolean; data: any }>('/auth/me');
    const u = res.data;
    return {
      id: u._id || u.id,
      name: u.name,
      email: u.email,
      school: 'Govt. Primary School, Dumka',
      district: 'Dumka',
      state: 'Jharkhand',
      primaryLanguage: u.preferredLanguage || 'hi',
      targetLanguage: u.targetLanguage || 'sat',
      avatar: '👩‍🏫',
    };
  }

  async logout(): Promise<void> {
    try {
      await this.request('/auth/logout', { method: 'POST' });
    } catch {
      // ignore
    } finally {
      this.clearToken();
    }
  }

  // --- Translation APIs ---
  async translate(
    text: string,
    sourceLanguage: SupportedLanguage = 'hi',
    targetLanguage: SupportedLanguage = 'sat',
    context?: string
  ): Promise<Translation> {
    const res = await this.request<{
      success: boolean;
      data: {
        sourceLanguage: SupportedLanguage;
        targetLanguage: SupportedLanguage;
        sourceText: string;
        translatedText: string;
        confidence: number;
        provider: string;
        validated: boolean;
      };
    }>('/translate', {
      method: 'POST',
      body: JSON.stringify({
        text,
        sourceLanguage,
        targetLanguage,
        context,
      }),
    });

    const d = res.data;
    return {
      id: 'trans-' + Date.now(),
      sourceText: d.sourceText,
      sourceLang: d.sourceLanguage,
      targetText: d.translatedText,
      targetLang: d.targetLanguage,
      timestamp: new Date().toISOString(),
      isMock: d.provider !== 'vernacularedu-curated-fln',
      category: context || 'General Teaching',
    };
  }

  // --- Lesson APIs ---
  async getLessons(): Promise<Lesson[]> {
    const res = await this.request<{ success: boolean; data: { items: any[] } }>('/lessons');
    const rawItems = res.data?.items || [];
    return rawItems.map((l) => ({
      id: l._id || l.id,
      title: l.title,
      classLevel: typeof l.classLevel === 'number' ? `Class ${l.classLevel}` : l.classLevel,
      subject: l.subject,
      topic: l.topic,
      targetLanguage: (l.language || 'sat') as SupportedLanguage,
      duration: l.duration || 30,
      learningOutcome: l.learningOutcome || '',
      difficulty: 'Beginner',
      sections: {
        objective: l.objective || '',
        teacherScript: l.teacherScript || '',
        translatedScript: l.translatedScript || '',
        studentActivity: Array.isArray(l.activities) ? l.activities[0] || '' : l.activities || '',
        examples: Array.isArray(l.examples) ? l.examples : [],
        practice: Array.isArray(l.practiceQuestions) ? l.practiceQuestions.join('. ') : l.practiceQuestions || '',
        assessment: l.assessment || '',
        homework: l.homework || '',
      },
      createdAt: l.createdAt || new Date().toISOString(),
      isSavedOffline: false,
      tags: ['Backend Synced', `Class ${l.classLevel}`, l.subject],
    }));
  }

  async getLessonById(id: string): Promise<Lesson | undefined> {
    const res = await this.request<{ success: boolean; data: any }>(`/lessons/${id}`);
    const l = res.data;
    if (!l) return undefined;
    return {
      id: l._id || l.id,
      title: l.title,
      classLevel: typeof l.classLevel === 'number' ? `Class ${l.classLevel}` : l.classLevel,
      subject: l.subject,
      topic: l.topic,
      targetLanguage: (l.language || 'sat') as SupportedLanguage,
      duration: l.duration || 30,
      learningOutcome: l.learningOutcome || '',
      difficulty: 'Beginner',
      sections: {
        objective: l.objective || '',
        teacherScript: l.teacherScript || '',
        translatedScript: l.translatedScript || '',
        studentActivity: Array.isArray(l.activities) ? l.activities[0] || '' : l.activities || '',
        examples: Array.isArray(l.examples) ? l.examples : [],
        practice: Array.isArray(l.practiceQuestions) ? l.practiceQuestions.join('. ') : l.practiceQuestions || '',
        assessment: l.assessment || '',
        homework: l.homework || '',
      },
      createdAt: l.createdAt || new Date().toISOString(),
      isSavedOffline: false,
      tags: ['Backend Synced', `Class ${l.classLevel}`, l.subject],
    };
  }

  async createLesson(input: {
    classLevel: string;
    subject: string;
    topic: string;
    targetLanguage: SupportedLanguage;
    difficulty: 'Beginner' | 'Standard' | 'Advanced';
    duration: number;
    learningOutcome?: string;
  }): Promise<Lesson> {
    const numericLevel = parseInt(input.classLevel.replace(/\D/g, ''), 10) || 1;
    const res = await this.request<{ success: boolean; data: any }>('/lessons/generate', {
      method: 'POST',
      body: JSON.stringify({
        classLevel: numericLevel,
        subject: input.subject,
        topic: input.topic,
        targetLanguage: input.targetLanguage,
        duration: input.duration || 30,
        learningOutcome: input.learningOutcome,
      }),
    });
    const l = res.data;
    return {
      id: l._id || l.id,
      title: l.title,
      classLevel: input.classLevel,
      subject: l.subject,
      topic: l.topic,
      targetLanguage: (l.language || input.targetLanguage) as SupportedLanguage,
      duration: l.duration || input.duration || 30,
      learningOutcome: l.learningOutcome || input.learningOutcome || '',
      difficulty: input.difficulty,
      sections: {
        objective: l.objective || '',
        teacherScript: l.teacherScript || '',
        translatedScript: l.translatedScript || '',
        studentActivity: Array.isArray(l.activities) ? l.activities[0] || '' : l.activities || '',
        examples: Array.isArray(l.examples) ? l.examples : [],
        practice: Array.isArray(l.practiceQuestions) ? l.practiceQuestions.join('. ') : l.practiceQuestions || '',
        assessment: l.assessment || '',
        homework: l.homework || '',
      },
      createdAt: l.createdAt || new Date().toISOString(),
      isSavedOffline: false,
      tags: ['AI Generated', input.classLevel, input.subject],
    };
  }

  async deleteLesson(id: string): Promise<boolean> {
    await this.request(`/lessons/${id}`, { method: 'DELETE' });
    return true;
  }

  // --- Worksheet APIs ---
  async getWorksheets(): Promise<Worksheet[]> {
    const res = await this.request<{ success: boolean; data: { items: any[] } }>('/worksheets');
    const rawItems = res.data?.items || [];
    return rawItems.map((w) => ({
      id: w._id || w.id,
      title: w.title,
      classLevel: typeof w.classLevel === 'number' ? `Class ${w.classLevel}` : w.classLevel,
      subject: w.subject,
      topic: w.topic,
      targetLanguage: (w.language || 'sat') as SupportedLanguage,
      difficulty: (w.difficulty === 'intermediate' ? 'Standard' : w.difficulty === 'advanced' ? 'Advanced' : 'Beginner') as any,
      questions: (w.questions || []).map((q: any, idx: number) => ({
        id: q._id || `wq-${idx}`,
        type: q.type || 'Multiple Choice',
        instructionSource: q.questionTextHindi || '',
        instructionTarget: q.questionTextTarget || '',
        content: q.image || '',
        options: q.options || [],
        correctAnswer: q.correctAnswer || '',
        hint: q.explanation || '',
      })),
      createdAt: w.createdAt || new Date().toISOString(),
      isSavedOffline: false,
    }));
  }

  async createWorksheet(input: {
    classLevel: string;
    subject: string;
    topic: string;
    targetLanguage: SupportedLanguage;
    difficulty: 'Beginner' | 'Standard' | 'Advanced';
    numQuestions?: number;
    questionTypes?: string[];
  }): Promise<Worksheet> {
    const numericLevel = parseInt(input.classLevel.replace(/\D/g, ''), 10) || 1;
    const res = await this.request<{ success: boolean; data: any }>('/worksheets/generate', {
      method: 'POST',
      body: JSON.stringify({
        classLevel: numericLevel,
        subject: input.subject,
        topic: input.topic,
        targetLanguage: input.targetLanguage,
        difficulty: input.difficulty.toLowerCase(),
        numberOfQuestions: input.numQuestions || 3,
      }),
    });
    const w = res.data;
    return {
      id: w._id || w.id,
      title: w.title,
      classLevel: input.classLevel,
      subject: w.subject,
      topic: w.topic,
      targetLanguage: (w.language || input.targetLanguage) as SupportedLanguage,
      difficulty: input.difficulty,
      questions: (w.questions || []).map((q: any, idx: number) => ({
        id: q._id || `wq-gen-${Date.now()}-${idx}`,
        type: q.type || 'Multiple Choice',
        instructionSource: q.questionTextHindi || '',
        instructionTarget: q.questionTextTarget || '',
        content: q.image || '',
        options: q.options || [],
        correctAnswer: q.correctAnswer || '',
        hint: q.explanation || '',
      })),
      createdAt: w.createdAt || new Date().toISOString(),
      isSavedOffline: false,
    };
  }

  async deleteWorksheet(id: string): Promise<boolean> {
    await this.request(`/worksheets/${id}`, { method: 'DELETE' });
    return true;
  }

  // --- Flashcard APIs ---
  async getFlashcardSets(): Promise<FlashcardSet[]> {
    const res = await this.request<{ success: boolean; data: { items: any[] } }>('/flashcards');
    const rawItems = res.data?.items || [];
    return rawItems.map((f) => ({
      id: f._id || f.id,
      title: f.title,
      category: f.category as any,
      language: (f.language || 'sat') as SupportedLanguage,
      cards: (f.cards || []).map((c: any, idx: number) => ({
        id: c._id || `fc-${idx}`,
        emoji: c.image || '🎴',
        sourceWord: c.HindiText,
        targetWord: c.targetText,
        pronunciation: c.pronunciation || '',
        englishMeaning: c.englishMeaning || '',
      })),
      createdAt: f.createdAt || new Date().toISOString(),
      isSavedOffline: true,
    }));
  }

  async createFlashcardSet(
    category: any,
    language: SupportedLanguage = 'sat',
    count: number = 5
  ): Promise<FlashcardSet> {
    const res = await this.request<{ success: boolean; data: any }>('/flashcards/generate', {
      method: 'POST',
      body: JSON.stringify({
        category,
        language,
        count,
      }),
    });
    const f = res.data;
    return {
      id: f._id || f.id,
      title: f.title,
      category: f.category,
      language: (f.language || language) as SupportedLanguage,
      cards: (f.cards || []).map((c: any, idx: number) => ({
        id: c._id || `fc-new-${idx}`,
        emoji: c.image || '🎴',
        sourceWord: c.HindiText,
        targetWord: c.targetText,
        pronunciation: c.pronunciation || '',
      })),
      createdAt: f.createdAt || new Date().toISOString(),
      isSavedOffline: true,
    };
  }

  async deleteFlashcard(id: string): Promise<boolean> {
    await this.request(`/flashcards/${id}`, { method: 'DELETE' });
    return true;
  }

  // --- Curriculum APIs ---
  async getCurriculum(): Promise<CurriculumItem[]> {
    const res = await this.request<{ success: boolean; data: { items: any[] } }>('/curriculum');
    const rawItems = res.data?.items || [];
    return rawItems.map((c, idx) => ({
      id: c._id || `curr-${idx}`,
      title: c.topic || `${c.subject} Concept`,
      classLevel: typeof c.classLevel === 'number' ? `Class ${c.classLevel}` : c.classLevel,
      subject: c.subject,
      competencyCode: `FLN-${(c.subject || 'GEN').slice(0, 3).toUpperCase()}-${c.classLevel || 1}.${idx + 1}`,
      learningOutcome: c.learningOutcome || '',
      topic: c.topic || '',
      language: (c.language || 'sat') as SupportedLanguage,
      duration: 35,
      activity: Array.isArray(c.activities) ? c.activities[0] || '' : c.activities || '',
      suggestedResources: ['Bilingual Flashcards', 'Math Activity Kit', 'Ol Chiki Chart'],
    }));
  }

  // --- Assessment APIs ---
  async getAssessments(): Promise<AssessmentQuestion[]> {
    const res = await this.request<{ success: boolean; data: { items: any[] } }>('/assessments');
    const rawItems = res.data?.items || [];
    const flattenedQuestions: AssessmentQuestion[] = [];

    rawItems.forEach((doc: any) => {
      (doc.questions || []).forEach((q: any, idx: number) => {
        flattenedQuestions.push({
          id: q._id || `aq-${doc._id}-${idx}`,
          classLevel: typeof doc.classLevel === 'number' ? `Class ${doc.classLevel}` : doc.classLevel,
          subject: doc.subject || 'Numeracy',
          promptHindi: q.question,
          promptSanthali: q.targetLanguageQuestion,
          visualContent: '📝',
          options: q.options || [],
          correctAnswer: q.correctAnswer || '',
          explanation: q.explanation || '',
        });
      });
    });

    return flattenedQuestions;
  }

  async submitAssessment(id: string, answers: any): Promise<any> {
    const res = await this.request<{ success: boolean; data: any }>(`/assessments/${id}/submit`, {
      method: 'POST',
      body: JSON.stringify({ answers }),
    });
    return res.data;
  }

  // --- Sync / Offline Manifest APIs ---
  async getOfflineManifest(): Promise<OfflineResource[]> {
    const res = await this.request<{ success: boolean; data: { manifest: { resources: any[] } } }>(
      '/sync/manifest'
    );
    const resources = res.data?.manifest?.resources || [];
    return resources.map((r: any) => ({
      id: r.id || r._id,
      type: r.type,
      title: `${r.type.toUpperCase()}: ${r.resourceId}`,
      sizeKb: Math.round((r.size || 2048) / 1024),
      downloadedAt: new Date().toISOString(),
      itemCount: 10,
    }));
  }

  // --- Speech APIs ---
  async synthesizeSpeech(text: string, language: string): Promise<string> {
    const res = await this.request<{ success: boolean; data: { audioUrl: string } }>('/speech/synthesize', {
      method: 'POST',
      body: JSON.stringify({ text, language }),
    });
    return res.data?.audioUrl || '';
  }
}

export const apiClient = new ApiClient();
