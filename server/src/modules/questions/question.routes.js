import express from "express";
import { Question } from "./question.model.js";
import { requireAdminAuth } from "../../middleware/auth.js";

const router = express.Router();

router.get("/", async (_req, res) => {
  const questions = await Question.find().sort({ order: 1, createdAt: 1 });
  res.json(questions);
});

router.post("/", requireAdminAuth, async (req, res) => {
  const question = await Question.create(req.body);
  res.status(201).json(question);
});

router.put("/:id", requireAdminAuth, async (req, res) => {
  const question = await Question.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!question) return res.status(404).json({ message: "Question not found" });
  res.json(question);
});

router.delete("/:id", requireAdminAuth, async (req, res) => {
  const question = await Question.findByIdAndDelete(req.params.id);
  if (!question) return res.status(404).json({ message: "Question not found" });
  res.status(204).send();
});

export default router;
