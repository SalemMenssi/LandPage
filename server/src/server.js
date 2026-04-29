import "dotenv/config";
import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import questionRoutes from "./modules/questions/question.routes.js";
import answerRoutes from "./modules/answers/answer.routes.js";
import authRoutes from "./modules/auth/auth.routes.js";
import { Question } from "./modules/questions/question.model.js";
import { defaultQuestions } from "./seed/defaultQuestions.js";

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/maieutica";
const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:5173";

app.use(cors({ origin: CLIENT_URL }));
app.use(express.json());

app.get("/api/health", (_req, res) => res.json({ ok: true }));
app.use("/api/auth", authRoutes);
app.use("/api/questions", questionRoutes);
app.use("/api/answers", answerRoutes);

app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(500).json({ message: "Server error" });
});

async function bootstrap() {
  await connectDB(MONGO_URI);
  const count = await Question.countDocuments();
  if (count === 0) {
    await Question.insertMany(defaultQuestions);
  }
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

bootstrap();
