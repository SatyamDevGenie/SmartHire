import express from "express";
import cors from "cors";

import authRoutes from "./routes/auth.Routes.js";
import resumeRoutes from "./routes/resume.Routes.js";
import jobRoutes from "./routes/job.Routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/resume", resumeRoutes);
app.use("/api/jobs", jobRoutes);

export default app;
