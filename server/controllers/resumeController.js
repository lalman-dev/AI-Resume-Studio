import fs from "fs";
import Resume from "../models/Resume.js";
import ImageKit from "../configs/imageKit.js";
import { pickResumeFields } from "../utils/pickResumeFields.js";

const discardTempFile = (file) => {
  if (file?.path) fs.promises.unlink(file.path).catch(() => {});
};

const parseResumeData = (raw) => {
  if (typeof raw !== "string") return raw;
  try {
    return JSON.parse(raw);
  } catch {
    throw new Error("resumeData is not valid JSON");
  }
};

export const createResume = async (req, res) => {
  try {
    const userId = req.userId;
    const { title } = req.body;

    const resume = await Resume.create({
      userId,
      title: title || "Untitled Resume",
    });

    return res.status(201).json({
      message: "Resume created successfully",
      resume,
    });
  } catch (error) {
    console.error("Create resume error:", error);
    return res.status(400).json({ message: error.message });
  }
};

export const listResumes = async (req, res) => {
  try {
    const resumes = await Resume.find({ userId: req.userId }).sort({
      updatedAt: -1,
    });
    return res.status(200).json({ resumes });
  } catch (error) {
    console.error("List resumes error:", error);
    return res.status(500).json({ message: "Failed to load resumes" });
  }
};

export const getResumeById = async (req, res) => {
  try {
    const userId = req.userId;
    const { resumeId } = req.params;

    const resume = await Resume.findOne({ _id: resumeId, userId });

    if (!resume) {
      return res.status(404).json({ message: "Resume not found" });
    }

    return res.status(200).json({ resume });
  } catch (error) {
    console.error("Get resume error:", error);
    return res.status(400).json({ message: error.message });
  }
};

export const getPublicResumeById = async (req, res) => {
  try {
    const { resumeId } = req.params;

    const resume = await Resume.findOne({
      _id: resumeId,
      public: true,
    }).select("-userId -__v");

    if (!resume) {
      return res.status(404).json({ message: "Resume not found" });
    }

    return res.status(200).json({ resume });
  } catch (error) {
    console.error("Get public resume error:", error);
    return res.status(400).json({ message: error.message });
  }
};

export const updateResume = async (req, res) => {
  const image = req.file;
  try {
    const userId = req.userId;
    const { resumeId, removeBackground } = req.body;

    if (!resumeId) {
      return res.status(400).json({ message: "resumeId is required" });
    }

    // Only whitelisted fields reach the database (no userId/_id overrides).
    const updatePayload = pickResumeFields(parseResumeData(req.body.resumeData));

    if (image) {
      try {
        const uploadResponse = await ImageKit.upload({
          file: fs.createReadStream(image.path),
          fileName: `resume-${resumeId}.png`,
          folder: "user-resumes",
          transformation: {
            pre:
              "w-300,h-300,fo-face,z-0.75" +
              (removeBackground === "true" ? ",e-bgremove" : ""),
          },
        });

        updatePayload.personal_info = {
          ...(updatePayload.personal_info || {}),
          image: uploadResponse.url,
        };
      } catch (uploadError) {
        console.error("Image upload error:", uploadError);
        return res.status(400).json({ message: "Failed to upload image" });
      }
    }

    const resume = await Resume.findOneAndUpdate(
      { _id: resumeId, userId },
      { $set: updatePayload },
      { new: true, runValidators: true },
    );

    if (!resume) {
      return res.status(404).json({ message: "Resume not found" });
    }

    return res.status(200).json({
      message: "Resume saved successfully",
      resume,
    });
  } catch (error) {
    console.error("Update resume error:", error);
    return res.status(400).json({ message: error.message });
  } finally {
    discardTempFile(image);
  }
};

export const deleteResume = async (req, res) => {
  try {
    const userId = req.userId;
    const { resumeId } = req.params;

    const deleted = await Resume.findOneAndDelete({
      _id: resumeId,
      userId,
    });

    if (!deleted) {
      return res.status(404).json({ message: "Resume not found" });
    }

    return res.status(200).json({ message: "Resume deleted successfully" });
  } catch (error) {
    console.error("Delete resume error:", error);
    return res.status(400).json({ message: error.message });
  }
};
