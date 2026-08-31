export interface TranslationResult {
  sourceLanguage: string;
  targetLanguage: string;
  sourceText: string;
  translatedText: string;
  confidence: number;
  provider: string;
  validated: boolean;
}

export interface TranslationProvider {
  translate(text: string, sourceLanguage: string, targetLanguage: string, context?: string): Promise<TranslationResult>;
  detectLanguage(text: string): Promise<string>;
  getSupportedLanguages(): Promise<string[]>;
}
