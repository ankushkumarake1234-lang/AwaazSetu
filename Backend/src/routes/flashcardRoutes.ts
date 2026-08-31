import { Router } from 'express';
import { generate, getAll, getOne, update, remove } from '../controllers/flashcardController';
import { requireAuth } from '../middleware/authMiddleware';

const router = Router();

router.post('/generate', requireAuth, generate);
router.get('/', requireAuth, getAll);
router.get('/:id', requireAuth, getOne);
router.put('/:id', requireAuth, update);
router.delete('/:id', requireAuth, remove);

export default router;
