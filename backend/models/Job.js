import mongoose from "mongoose";

const jobSchema = new mongoose.Schema({
    title: String,
    skillsRequired: [String]
});

export default mongoose.model("Job", jobSchema);
