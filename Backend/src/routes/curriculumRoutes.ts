import { Router } from 'express';
import { getAll, getOne } from '../controllers/curriculumController';
import { requireAuth } from '../middleware/authMiddleware';

const router = Router();

router.get('/', requireAuth, getAll);
router.get('/:id', requireAuth, getOne);

export default router;
