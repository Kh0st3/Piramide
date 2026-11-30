import { Router } from "express";

import {
  getStrategyRules,
  createStrategyRule
} from "../controllers/strategyRules.controller";

const router = Router();

router.get("/", getStrategyRules);

router.post("/", createStrategyRule);

export default router;