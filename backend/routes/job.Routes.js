import express from "express";
import {
    createJob,
    getAllJobs,
    matchJob
} from "../controllers/job.controller.js";
import { protect } from "../middlewares/auth.middleware.js";

const router = express.Router();

// Create a job
router.post("/", protect, createJob);

// Get all jobs
router.get("/", getAllJobs);

// Match resume with a job
router.get("/:id/match", protect, matchJob);

export default router;
