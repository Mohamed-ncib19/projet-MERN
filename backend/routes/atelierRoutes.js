import { Router } from 'express';
import {
  listerAteliers,
  creerAtelier,
  modifierAtelier,
  supprimerAtelier,
} from '../controllers/atelierController.js';
import protect from '../middlewares/protect.js';
import admin from '../middlewares/admin.js';

const router = Router();

router.use(protect);

router.get('/', listerAteliers);
router.post('/', admin, creerAtelier);
router.put('/:id', admin, modifierAtelier);
router.delete('/:id', admin, supprimerAtelier);

export default router;
