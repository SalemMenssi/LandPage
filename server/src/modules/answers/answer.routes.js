import express from "express";
import { Answer } from "./answer.model.js";
import { requireAdminAuth } from "../../middleware/auth.js";

const router = express.Router();

router.post("/", async (req, res) => {
  const answer = await Answer.create(req.body);
  res.status(201).json(answer);
});

router.get("/", requireAdminAuth, async (_req, res) => {
  const answers = await Answer.find().sort({ createdAt: -1 });
  res.json(answers);
});

export default router;
