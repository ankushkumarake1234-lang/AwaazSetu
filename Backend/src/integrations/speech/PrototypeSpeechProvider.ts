import { SpeechRecognitionProvider, SpeechRecognitionResult } from './SpeechRecognitionProvider';
import { AIProviderError } from '../../utils/errors';

export class PrototypeSpeechProvider implements SpeechRecognitionProvider {
  async transcribe(audioBuffer: Buffer, language: string): Promise<SpeechRecognitionResult> {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    if (language === 'sat') {
      throw new AIProviderError('Santhali speech recognition is not yet available in this prototype.');
    }

    return {
      text: "बच्चों, आज हम गिनती सीखेंगे।", // Prototype static response
      language,
      duration: 2.8,
      confidence: 0.85,
      provider: 'prototype',
    };
  }

  async getSupportedLanguages(): Promise<string[]> {
    return ['hi'];
  }
}
