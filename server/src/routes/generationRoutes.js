import { Router } from "express";
import {
  generateTests,
  listProjectGenerations,
  regenerateTests,
  saveFeedback
} from "../controllers/generationController.js";
import { requireAuth } from "../middlewares/authMiddleware.js";

const router = Router();

router.use(requireAuth);
router.post("/tests", generateTests);
router.post("/regenerate", regenerateTests);
router.patch("/:generationId/feedback", saveFeedback);
router.get("/projects/:projectId", listProjectGenerations);

export default router;
