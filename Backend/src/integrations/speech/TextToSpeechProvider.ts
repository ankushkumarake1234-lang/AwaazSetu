export interface TextToSpeechResult {
  audioBuffer: Buffer;
  contentType: string;
  provider: string;
}

export interface TextToSpeechProvider {
  synthesize(text: string, language: string): Promise<TextToSpeechResult>;
  getSupportedLanguages(): Promise<string[]>;
}
