import mongoose from "mongoose";

const jobSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    company: String,
    position: String,
    status: {
        type: String,
        enum: ["Applied", "Interview", "Rejected", "Offer"],
        default: "Applied"
    },
    location: String
}, { timestamps: true });

export default mongoose.model("Job", jobSchema);