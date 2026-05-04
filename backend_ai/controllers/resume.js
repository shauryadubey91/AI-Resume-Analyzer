const ResumeModel = require("../models/resume");
const pdfParse = require("pdf-parse");
const fs = require("fs/promises");
const mongoose = require("mongoose");
const { GoogleGenerativeAI } = require("@google/generative-ai");

require("dotenv").config();

const addResume = async (req, res) => {
  try {
    const { job_desc, user } = req.body;

    if (!req.file) {
      return res.status(400).json({ message: "File upload failed" });
    }

    if (!job_desc?.trim()) {
      return res.status(400).json({ message: "Job description required" });
    }

    if (!user || !mongoose.Types.ObjectId.isValid(user)) {
      return res.status(400).json({ message: "Invalid user ID" });
    }

    // 📄 PDF READ
    let resumeText = "";
    try {
      const buffer = await fs.readFile(req.file.path);
      const pdfData = await pdfParse(buffer);

      resumeText = pdfData.text
        ?.replace(/\s+/g, " ")
        .trim()
        .slice(0, 3000) || "";
    } catch (err) {
      console.log("PDF Error:", err.message);
      resumeText = "No resume content available";
    }

    const jobDescText = job_desc.trim().slice(0, 2000);

    // 🤖 PROMPT
    const prompt = `
Return STRICT JSON only:

{
  "score": number,
  "feedback": "short explanation",
  "missing_skills": ["skill1"],
  "suggestions": ["suggestion1"]
}

Resume:
${resumeText}

Job Description:
${jobDescText}
`;

    let score = 0;
    let feedback = "AI analysis unavailable";
    let missing_skills = [];
    let suggestions = [];

    try {
      const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

      const model = genAI.getGenerativeModel({
        model: "gemini-1.5-flash"
      });

      const result = await model.generateContent(prompt);

      const aiText = result.response.text();

      console.log("AI TEXT:", aiText);

      try {
        const parsed = JSON.parse(aiText);

        score = Number(parsed.score) || 0;
        feedback = parsed.feedback || "";

        missing_skills = Array.isArray(parsed.missing_skills)
          ? parsed.missing_skills
          : [];

        suggestions = Array.isArray(parsed.suggestions)
          ? parsed.suggestions
          : [];

      } catch {
        const match = aiText.match(/(\d{1,3})/);
        score = match ? Number(match[1]) : 0;
        feedback = aiText;
      }

    } catch (err) {
      console.log("🔥 Gemini Error:", err.message);
    }

    // 💾 SAVE DB
    await ResumeModel.create({
      user: new mongoose.Types.ObjectId(user),
      resume_name: req.file.originalname,
      job_desc,
      score: Number(score) || 0,
      feedback
    });

    await fs.unlink(req.file.path).catch(() => {});

    return res.status(200).json({
      message: "Analysis done",
      data: {
        score,
        feedback,
        missing_skills,
        suggestions
      }
    });

  } catch (err) {
    console.log("🔥 SERVER ERROR:", err);
    return res.status(500).json({
      message: "Internal Server Error",
      error: err.message
    });
  }
};

module.exports = {
  addResume
};