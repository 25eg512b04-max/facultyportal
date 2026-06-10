import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// FREE AI (Gemini)
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Health check
app.get("/", (req, res) => {
  res.send("Backend is running fine 🚀");
});

// AI route
app.post("/generate-questions", (req, res) => {
  const { subject, topic, type, difficulty, bloomLevel } = req.body;

  const questions = [
  `1. Explain ${topic} in ${subject}.`,
  `2. Describe key concepts of ${topic}.`,
  `3. Apply ${topic} in real-world scenarios.`,
  `4. Analyze problems related to ${topic}.`,
  `5. Evaluate the importance of ${topic}.`,
].join("\n");

  res.json({ questions });
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
