import { Request, Response, NextFunction } from 'express';
import * as assessmentService from '../services/assessmentService';

export const generate = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = (req as any).user?.id;
    const data = await assessmentService.generateAssessment(req.body, userId);
    res.status(201).json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

export const getAll = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await assessmentService.getAssessments(req.query);
    res.status(200).json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

export const getOne = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await assessmentService.getAssessmentById(req.params.id as string);
    res.status(200).json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

export const submit = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await assessmentService.submitAssessment(req.params.id as string, req.body.answers);
    res.status(200).json({ success: true, data });
  } catch (error) {
    next(error);
  }
};
