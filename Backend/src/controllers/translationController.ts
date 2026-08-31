import { Request, Response, NextFunction } from 'express';
import * as translationService from '../services/translationService';

export const translate = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { text, sourceLanguage, targetLanguage, context } = req.body;
    
    const data = await translationService.translateText(
      text,
      sourceLanguage,
      targetLanguage,
      context
    );

    res.status(200).json({ success: true, data });
  } catch (error) {
    next(error);
  }
};
