import { Router } from 'express';
import { generate, getAll, getOne, submit } from '../controllers/assessmentController';
import { requireAuth } from '../middleware/authMiddleware';

const router = Router();

router.post('/generate', requireAuth, generate);
router.get('/', requireAuth, getAll);
router.get('/:id', requireAuth, getOne);
router.post('/:id/submit', requireAuth, submit);

export default router;
