import express from "express";
import Job from "../models/job.js";

const router = express.Router();

router.post("/", async (req, res) => {
    const job = await Job.create(req.body);
    res.json(job);
});

router.get("/", async (req, res) => {
    const jobs = await Job.find();
    res.json(jobs);
});

router.put("/:id", async (req, res) => {
    const job = await Job.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(job);
});

router.delete("/:id", async (req, res) => {
    await Job.findByIdAndDelete(req.params.id);
    res.json("Deleted");
});

export default router;