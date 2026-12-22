import { Router } from 'express';
import {
  listerEvenements,
  obtenirEvenement,
  creerEvenement,
  modifierEvenement,
  supprimerEvenement,
  participer,
  annulerParticipation,
} from '../controllers/evenementController.js';
import protect from '../middlewares/protect.js';
import admin from '../middlewares/admin.js';

const router = Router();

router.use(protect); // toutes les routes de ce fichier exigent un jeton

router.get('/', listerEvenements);
router.get('/:id', obtenirEvenement);
router.post('/', admin, creerEvenement);
router.put('/:id', admin, modifierEvenement);
router.delete('/:id', admin, supprimerEvenement);

router.post('/:id/participants', participer);
router.delete('/:id/participants', annulerParticipation);

export default router;
