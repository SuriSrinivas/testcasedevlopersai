import { Router } from "express";
import { create, index, show } from "../controllers/projectController.js";
import { requireAuth } from "../middlewares/authMiddleware.js";

const router = Router();

router.use(requireAuth);
router.post("/", create);
router.get("/", index);
router.get("/:id", show);

export default router;
