import mongoose from "mongoose";

const resumeSchema = new mongoose.Schema({
    userId: mongoose.Schema.Types.ObjectId,
    text: String,
    skills: [String]
}, { timestamps: true });

export default mongoose.model("Resume", resumeSchema);
