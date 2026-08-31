import { Router } from 'express';
import { getManifest, getChanges } from '../controllers/syncController';

const router = Router();

// In a real app, these might require auth, but they are often accessible via an API key for devices
router.get('/manifest', getManifest);
router.get('/changes', getChanges);

export default router;
