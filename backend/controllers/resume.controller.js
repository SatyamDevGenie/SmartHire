import Resume from "../models/Resume.js";
import { extractSkills } from "../services/ai.service.js";
import { createRequire } from "module";

const require = createRequire(import.meta.url);
const pdfParse = require("pdf-parse");

export const uploadResume = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: "No resume uploaded" });
        }

        const data = await pdfParse(req.file.buffer);
        const skills = await extractSkills(data.text);

        await Resume.create({
            userId: req.user.id,
            text: data.text,
            skills
        });

        res.json({
            message: "Resume processed successfully",
            skills
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Resume processing failed" });
    }
};
