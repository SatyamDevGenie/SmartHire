import Job from "../models/Job.js";
import Resume from "../models/Resume.js";

export const createJob = async (req, res) => {
    const { title, skillsRequired } = req.body;

    const job = await Job.create({
        title,
        skillsRequired
    });

    res.status(201).json(job);
};

export const getAllJobs = async (req, res) => {
    const jobs = await Job.find();
    res.json(jobs);
};

export const matchJob = async (req, res) => {
    const job = await Job.findById(req.params.id);
    if (!job) {
        return res.status(404).json({ message: "Job not found" });
    }

    const resume = await Resume.findOne({ userId: req.user.id });
    if (!resume) {
        return res.status(404).json({ message: "Resume not found" });
    }

    const matchedSkills = resume.skills.filter(skill =>
        job.skillsRequired.includes(skill)
    );

    const missingSkills = job.skillsRequired.filter(
        skill => !resume.skills.includes(skill)
    );

    const matchScore = Math.round(
        (matchedSkills.length / job.skillsRequired.length) * 100
    );

    res.json({
        matchScore,
        matchedSkills,
        missingSkills
    });
};
