import { Router } from 'express';
import { body } from 'express-validator';
import { computeJourney, myJourneys } from '../controllers/journeyController.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.post('/',
  body('fromId').isString(),
  body('toId').isString(),
  body('optimize').optional().isIn(['time', 'interchanges']),
  computeJourney
);

router.get('/me', requireAuth, myJourneys);

export default router;
