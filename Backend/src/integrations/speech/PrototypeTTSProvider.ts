import { TextToSpeechProvider, TextToSpeechResult } from './TextToSpeechProvider';
import { AIProviderError } from '../../utils/errors';

export class PrototypeTTSProvider implements TextToSpeechProvider {
  async synthesize(text: string, language: string): Promise<TextToSpeechResult> {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    if (language === 'sat') {
      throw new AIProviderError('Target language speech synthesis is not currently available.');
    }

    // In a real app, this would be MP3 data
    const fakeAudioBuffer = Buffer.from('fake-audio-data'); 

    return {
      audioBuffer: fakeAudioBuffer,
      contentType: 'audio/mpeg',
      provider: 'prototype',
    };
  }

  async getSupportedLanguages(): Promise<string[]> {
    return ['hi'];
  }
}
