import { Router } from 'express';
import { login, getCurrentUser } from '../controllers/authController';
import { authenticate } from '../middleware/auth';
import { validateBody } from '../utils/validators';
import { LoginSchema } from '../types';

const router = Router();

/**
 * POST /api/auth/login
 * Admin login
 */
router.post('/login', validateBody(LoginSchema), login);

/**
 * GET /api/auth/me
 * Get current authenticated user
 */
router.get('/me', authenticate, getCurrentUser);

export default router;
