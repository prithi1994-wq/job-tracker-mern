import mongoose from "mongoose";

const interviewSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    job: { type: mongoose.Schema.Types.ObjectId, ref: "Job" },
    interviewDate: Date,
    interviewType: String,
    notes: String
}, { timestamps: true });

export default mongoose.model("Interview", interviewSchema);