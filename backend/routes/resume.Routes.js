import express from "express";
import multer from "multer";
import { uploadResume } from "../controllers/resume.controller.js";
import { protect } from "../middlewares/auth.middleware.js";

const upload = multer();
const router = express.Router();

router.post("/upload", protect, upload.single("resume"), uploadResume);

export default router;
