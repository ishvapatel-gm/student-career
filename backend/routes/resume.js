const express = require("express");
const Resume = require("../models/Resume");

const router = express.Router();

/* CREATE/UPDATE RESUME */
router.post("/save", async (req, res) => {
  const { userId, fullName, email, phone, location, summary, skills, experience, education, projects, certifications } = req.body;

  try {
    if (!userId || !fullName || !email || !phone) {
      return res.status(400).json({ message: "User ID, Full Name, Email, and Phone are required" });
    }

    // Check if resume exists
    let resume = await Resume.findOne({ userId });

    if (resume) {
      // Update existing resume
      resume.fullName = fullName;
      resume.email = email;
      resume.phone = phone;
      resume.location = location || resume.location;
      resume.summary = summary || resume.summary;
      resume.skills = skills || resume.skills;
      resume.experience = experience || resume.experience;
      resume.education = education || resume.education;
      resume.projects = projects || resume.projects;
      resume.certifications = certifications || resume.certifications;
      resume.updatedAt = new Date();
      await resume.save();
    } else {
      // Create new resume
      resume = new Resume({
        userId,
        fullName,
        email,
        phone,
        location,
        summary,
        skills,
        experience,
        education,
        projects,
        certifications
      });
      await resume.save();
    }

    res.status(200).json({ message: "Resume saved successfully", resume });
  } catch (error) {
    console.error("SAVE RESUME ERROR:", error);
    res.status(500).json({ message: error.message || "Server error" });
  }
});

/* GET USER RESUME */
router.get("/:userId", async (req, res) => {
  try {
    const resume = await Resume.findOne({ userId: req.params.userId });
    
    if (!resume) {
      return res.status(404).json({ message: "Resume not found", resume: null });
    }

    res.status(200).json(resume);
  } catch (error) {
    console.error("GET RESUME ERROR:", error);
    res.status(500).json({ message: error.message || "Server error" });
  }
});

/* GET RESUME SKILLS */
router.get("/skills/:userId", async (req, res) => {
  try {
    const resume = await Resume.findOne({ userId: req.params.userId });
    
    if (!resume) {
      return res.status(200).json({ skills: [] });
    }

    res.status(200).json({ skills: resume.skills });
  } catch (error) {
    console.error("GET RESUME SKILLS ERROR:", error);
    res.status(500).json({ message: error.message || "Server error" });
  }
});

module.exports = router;
