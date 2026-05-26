import { Router } from "express";
import { json, markdown, pdf } from "../controllers/exportController.js";
import { requireAuth } from "../middlewares/authMiddleware.js";

const router = Router();

router.use(requireAuth);
router.get("/markdown/:projectId", markdown);
router.get("/pdf/:projectId", pdf);
router.get("/json/:projectId", json);

export default router;
