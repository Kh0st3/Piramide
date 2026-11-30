import { Router } from 'express';
import { getOdds, createOdds } from '../controllers/odds.controller';

const router = Router();

router.get('/', getOdds);

router.post('/', createOdds);

export default router;