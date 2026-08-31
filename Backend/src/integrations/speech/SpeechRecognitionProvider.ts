export interface SpeechRecognitionResult {
  text: string;
  language: string;
  duration: number;
  confidence: number;
  provider: string;
}

export interface SpeechRecognitionProvider {
  transcribe(audioBuffer: Buffer, language: string): Promise<SpeechRecognitionResult>;
  getSupportedLanguages(): Promise<string[]>;
}
