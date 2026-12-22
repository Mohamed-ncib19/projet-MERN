import { Router } from 'express';
import {
  listerAvis,
  creerAvis,
  modifierAvis,
  supprimerAvis,
} from '../controllers/avisController.js';
import protect from '../middlewares/protect.js';

const router = Router();

router.use(protect);

router.get('/', listerAvis);
router.post('/', creerAvis);
router.put('/:id', modifierAvis);
router.delete('/:id', supprimerAvis);

export default router;
