import { Request, Response, NextFunction } from 'express';
import * as flashcardService from '../services/flashcardService';

export const generate = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = (req as any).user?.id;
    const data = await flashcardService.generateFlashcards(req.body, userId);
    res.status(201).json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

export const getAll = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await flashcardService.getFlashcards(req.query);
    res.status(200).json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

export const getOne = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await flashcardService.getFlashcardById(req.params.id as string);
    res.status(200).json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

export const update = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await flashcardService.updateFlashcard(req.params.id as string, req.body);
    res.status(200).json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

export const remove = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await flashcardService.deleteFlashcard(req.params.id as string);
    res.status(200).json({ success: true, data: { message: 'Flashcard deleted' } });
  } catch (error) {
    next(error);
  }
};
