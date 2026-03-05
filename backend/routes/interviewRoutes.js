import express from "express";
import Interview from "../models/interview.js";

const router = express.Router();

router.post("/", async (req, res) => {
    const interview = await Interview.create(req.body);
    res.json(interview);
});

router.get("/", async (req, res) => {
    const interviews = await Interview.find().populate("job");
    res.json(interviews);
});

export default router;