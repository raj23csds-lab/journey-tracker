import { Router } from 'express';
import { body } from 'express-validator';
import { login, register } from '../controllers/authController.js';

const router = Router();

router.post('/register',
  body('email').isEmail(),
  body('name').isLength({ min: 2 }),
  body('password').isLength({ min: 6 }),
  register
);

router.post('/login',
  body('email').isEmail(),
  body('password').isLength({ min: 6 }),
  login
);

export default router;
