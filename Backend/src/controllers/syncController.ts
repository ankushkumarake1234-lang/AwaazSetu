import { Request, Response, NextFunction } from 'express';
import * as syncService from '../services/syncService';

export const getManifest = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await syncService.getSyncManifest(req.query);
    res.status(200).json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

export const getChanges = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await syncService.getSyncChanges(req.query);
    res.status(200).json({ success: true, data });
  } catch (error) {
    next(error);
  }
};
