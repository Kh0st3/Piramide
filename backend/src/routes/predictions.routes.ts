import { Router } from "express";

import {
  getPredictions,
  createPrediction
} from "../controllers/predictions.controller";

const router = Router();

router.get("/", getPredictions);

router.post("/", createPrediction);

export default router;