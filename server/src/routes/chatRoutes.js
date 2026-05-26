import { Router } from "express";
import { createChat, listChats } from "../controllers/chatController.js";
import { requireAuth } from "../middlewares/authMiddleware.js";

const router = Router();

router.use(requireAuth);
router.post("/", createChat);
router.get("/:projectId", listChats);

export default router;
