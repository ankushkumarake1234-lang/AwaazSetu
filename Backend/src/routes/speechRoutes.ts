import { Router } from 'express';
import multer from 'multer';
import { transcribe, synthesize } from '../controllers/speechController';
import { requireAuth } from '../middleware/authMiddleware';
import rateLimit from 'express-rate-limit';

const router = Router();
const upload = multer({ 
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB limit
});

const speechLimiter = rateLimit({
  windowMs: 1 * 60 * 1000,
  max: 20, 
  message: { success: false, error: { code: 'TOO_MANY_REQUESTS', message: 'Too many speech requests.' } }
});

router.post('/transcribe', requireAuth, speechLimiter, upload.single('audio'), transcribe);
router.post('/synthesize', requireAuth, speechLimiter, synthesize);

export default router;
