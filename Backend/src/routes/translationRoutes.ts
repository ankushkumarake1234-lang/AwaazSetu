import { Router } from 'express';
import { translate } from '../controllers/translationController';
import { requireAuth } from '../middleware/authMiddleware';
import rateLimit from 'express-rate-limit';

const router = Router();

const translateLimiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute
  max: 30, 
  message: { success: false, error: { code: 'TOO_MANY_REQUESTS', message: 'Too many translation requests.' } }
});

router.post('/', requireAuth, translateLimiter, translate);

export default router;
