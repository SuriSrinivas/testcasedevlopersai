import { Router } from "express";
import { importGithubRepository, uploadRepository } from "../controllers/repositoryController.js";
import { requireAuth } from "../middlewares/authMiddleware.js";
import { repositoryUpload } from "../middlewares/uploadMiddleware.js";

const router = Router();

router.use(requireAuth);
router.post("/upload", repositoryUpload.single("repository"), uploadRepository);
router.post("/github", importGithubRepository);

export default router;
