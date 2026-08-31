import { PrototypeSpeechProvider } from '../integrations/speech/PrototypeSpeechProvider';
import { PrototypeTTSProvider } from '../integrations/speech/PrototypeTTSProvider';
import { SpeechRecognitionProvider } from '../integrations/speech/SpeechRecognitionProvider';
import { TextToSpeechProvider } from '../integrations/speech/TextToSpeechProvider';
import { ValidationError } from '../utils/errors';

const sttProvider: SpeechRecognitionProvider = new PrototypeSpeechProvider();
const ttsProvider: TextToSpeechProvider = new PrototypeTTSProvider();

export const transcribeAudio = async (audioBuffer: Buffer, language: string) => {
  if (!audioBuffer || !language) {
    throw new ValidationError('Audio file and language are required');
  }
  return await sttProvider.transcribe(audioBuffer, language);
};

export const synthesizeSpeech = async (text: string, language: string) => {
  if (!text || !language) {
    throw new ValidationError('Text and language are required');
  }
  return await ttsProvider.synthesize(text, language);
};
