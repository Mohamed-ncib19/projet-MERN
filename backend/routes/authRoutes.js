import { Router } from 'express';
import { register, login, profil } from '../controllers/authController.js';
import protect from '../middlewares/protect.js';

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.get('/profil', protect, profil);

export default router;
