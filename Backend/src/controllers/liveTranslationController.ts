import { Request, Response, NextFunction } from 'express';
import * as speechService from '../services/speechService';
import * as translationService from '../services/translationService';
import { ValidationError } from '../utils/errors';

export const liveTranslation = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const startedAt = Date.now();
    const sourceLanguage = req.body.sourceLanguage || 'hi';
    const targetLanguage = req.body.targetLanguage || 'sat';

    if (!req.file) {
      throw new ValidationError('Audio file is required');
    }

    // 1. Speech to Text
    const sttResult = await speechService.transcribeAudio(req.file.buffer, sourceLanguage);
    const transcriptionCompletedAt = Date.now();

    // 2. Translation
    const translationResult = await translationService.translateText(
      sttResult.text,
      sourceLanguage,
      targetLanguage,
      'classroom' // default context
    );
    const translationCompletedAt = Date.now();

    // 3. Text to Speech
    let audioUrl = null;
    let ttsCompletedAt = translationCompletedAt;
    try {
      const ttsResult = await speechService.synthesizeSpeech(translationResult.translatedText, targetLanguage);
      audioUrl = `data:${ttsResult.contentType};base64,${ttsResult.audioBuffer.toString('base64')}`;
      ttsCompletedAt = Date.now();
    } catch (error) {
      // Ignore TTS error in live pipeline, we still return the translated text
      ttsCompletedAt = Date.now();
    }

    const completedAt = Date.now();

    res.status(200).json({
      success: true,
      data: {
        transcription: sttResult.text,
        translation: translationResult.translatedText,
        audioUrl,
        processingTimeMs: completedAt - startedAt,
        metrics: {
          sttTimeMs: transcriptionCompletedAt - startedAt,
          translationTimeMs: translationCompletedAt - transcriptionCompletedAt,
          ttsTimeMs: ttsCompletedAt - translationCompletedAt,
        }
      }
    });
  } catch (error) {
    next(error);
  }
};
