import { Router } from 'express';
import multer from 'multer';
import { liveTranslation } from '../controllers/liveTranslationController';
import { requireAuth } from '../middleware/authMiddleware';
import rateLimit from 'express-rate-limit';

const router = Router();
const upload = multer({ 
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB limit
});

const liveLimiter = rateLimit({
  windowMs: 1 * 60 * 1000,
  max: 20, 
  message: { success: false, error: { code: 'TOO_MANY_REQUESTS', message: 'Too many live translation requests.' } }
});

router.post('/', requireAuth, liveLimiter, upload.single('audio'), liveTranslation);

export default router;
