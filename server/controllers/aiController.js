import Resume from "../models/Resume.js";
import ai from "../configs/ai.js";
import { pickResumeFields } from "../utils/pickResumeFields.js";
import { extractJson } from "../utils/extractJson.js";

const MAX_RESUME_CHARS = 20000;

export const enhanceProfessionalSummary = async (req, res) => {
  try {
    const { userContent } = req.body;

    if (!userContent || userContent.trim().length === 0) {
      return res.status(400).json({ message: "Summary text is required" });
    }

    const response = await ai.chat.completions.create({
      model: process.env.OPENAI_MODEL,
      messages: [
        {
          role: "system",
          content:
            "You are a professional resume writer. Transform the user's draft into a polished 1-2 sentence professional summary highlighting key skills and career objectives. Optimize for ATS. Return only the enhanced summary text without explanations.",
        },
        { role: "user", content: userContent },
      ],
    });

    const enhancedContent = response.choices[0].message.content;
    return res.status(200).json({ enhancedContent });
  } catch (error) {
    console.error("Enhance summary error:", error);
    return res.status(500).json({ message: "Failed to enhance summary" });
  }
};

export const enhanceJobDescription = async (req, res) => {
  try {
    const { userContent } = req.body;

    if (!userContent || userContent.trim().length < 20) {
      return res
        .status(400)
        .json({ message: "Please write a job description first" });
    }

    const response = await ai.chat.completions.create({
      model: process.env.OPENAI_MODEL,
      messages: [
        {
          role: "system",
          content:
            "You are a professional resume writer. Transform the user's job description draft into polished bullet points highlighting responsibilities, achievements, and measurable impact. Start with action verbs, emphasize skills and tools, quantify results. Optimize for ATS. Return only the bullet points without explanations.",
        },
        {
          role: "user",
          content: userContent.slice(0, 3000),
        },
      ],
    });

    return res.json({ result: response.choices[0].message.content });
  } catch (error) {
    console.error("Enhance job description error:", error);
    return res
      .status(500)
      .json({ message: "Failed to enhance job description" });
  }
};

export const uploadResume = async (req, res) => {
  try {
    const { resumeText, title } = req.body;
    const userId = req.userId;

    if (typeof resumeText !== "string" || resumeText.trim().length === 0) {
      return res.status(400).json({ message: "Resume text is required" });
    }

    const systemPrompt =
      "You are an expert resume parser. Extract data from the provided resume text and return strictly valid JSON matching the schema. Be professional, concise, and ATS-friendly. Return ONLY the JSON object with no preamble.";

    const userPrompt = `Extract resume data:\n\n${resumeText.slice(0, MAX_RESUME_CHARS)}\n\nReturn this JSON structure:\n\n{\n  "professional_summary": "",\n  "skills": [],\n  "personal_info": {\n    "full_name": "",\n    "profession": "",\n    "email": "",\n    "phone": "",\n    "location": "",\n    "linkedin": "",\n    "website": ""\n  },\n  "experience": [{"company": "", "position": "", "start_date": "", "end_date": "", "description": "", "is_current": false}],\n  "project": [{"name": "", "type": "", "description": ""}],\n  "education": [{"institution": "", "degree": "", "field": "", "graduation_date": "", "gpa": ""}]\n}`;

    const response = await ai.chat.completions.create({
      model: process.env.OPENAI_MODEL,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
    });

    let parsedData;
    try {
      parsedData = extractJson(response.choices[0].message.content);
    } catch {
      return res.status(400).json({ message: "Failed to parse resume data" });
    }

    // Server-owned fields come last so model output can never override them.
    const newResume = await Resume.create({
      ...pickResumeFields(parsedData),
      userId,
      public: false,
      title: (typeof title === "string" && title.trim().slice(0, 120)) || "Uploaded Resume",
    });

    return res.status(201).json({ resumeId: newResume._id });
  } catch (error) {
    console.error("Upload resume error:", error);
    return res.status(500).json({ message: "Failed to upload resume" });
  }
};
