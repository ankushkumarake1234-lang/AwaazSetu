import { Request, Response, NextFunction } from 'express';
import * as speechService from '../services/speechService';
import { ValidationError } from '../utils/errors';

export const transcribe = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const language = req.body.language;
    if (!req.file) {
      throw new ValidationError('Audio file is required');
    }

    const data = await speechService.transcribeAudio(req.file.buffer, language);
    res.status(200).json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

export const synthesize = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { text, language } = req.body;
    const data = await speechService.synthesizeSpeech(text, language);

    // Instead of streaming back, returning base64 for simplicity in the JSON API
    // Real implementation could stream binary data
    res.status(200).json({
      success: true,
      data: {
        audioUrl: `data:${data.contentType};base64,${data.audioBuffer.toString('base64')}`,
        provider: data.provider,
      }
    });
  } catch (error) {
    next(error);
  }
};
