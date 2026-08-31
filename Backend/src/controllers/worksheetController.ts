import { Request, Response, NextFunction } from 'express';
import * as worksheetService from '../services/worksheetService';

export const generate = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = (req as any).user?.id;
    const data = await worksheetService.generateWorksheet(req.body, userId);
    res.status(201).json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

export const getAll = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await worksheetService.getWorksheets(req.query);
    res.status(200).json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

export const getOne = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await worksheetService.getWorksheetById(req.params.id as string);
    res.status(200).json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

export const update = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await worksheetService.updateWorksheet(req.params.id as string, req.body);
    res.status(200).json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

export const remove = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await worksheetService.deleteWorksheet(req.params.id as string);
    res.status(200).json({ success: true, data: { message: 'Worksheet deleted' } });
  } catch (error) {
    next(error);
  }
};
