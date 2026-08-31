import { Request, Response, NextFunction } from 'express';
import * as curriculumService from '../services/curriculumService';

export const getAll = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await curriculumService.getCurriculum(req.query);
    res.status(200).json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

export const getOne = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await curriculumService.getCurriculumById(req.params.id as string);
    res.status(200).json({ success: true, data });
  } catch (error) {
    next(error);
  }
};
