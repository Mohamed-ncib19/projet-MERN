import { Router } from 'express';
import { listerMembres, modifierRole, supprimerMembre } from '../controllers/membreController.js';
import protect from '../middlewares/protect.js';
import admin from '../middlewares/admin.js';

const router = Router();

router.use(protect, admin); // gestion des membres : administrateurs uniquement

router.get('/', listerMembres);
router.put('/:id', modifierRole);
router.delete('/:id', supprimerMembre);

export default router;
