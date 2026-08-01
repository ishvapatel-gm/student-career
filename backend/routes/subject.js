const express = require("express");
const Subject = require("../models/Subject");
const CareerGuide = require("../models/CareerGuide");
const User = require("../models/User");

const router = express.Router();

/* GET ALL SUBJECTS */
router.get("/all", async (req, res) => {
  try {
    // Try to get from CareerGuide first, fallback to Subject
    let subjects = await CareerGuide.find({}, "name photo description");
    
    if (subjects.length === 0) {
      subjects = await Subject.find({}, "name photo description");
    }
    
    res.status(200).json(subjects);
  } catch (error) {
    console.error("GET SUBJECTS ERROR:", error);
    res.status(500).json({ message: error.message || "Server error" });
  }
});

/* GET SUBJECT DETAILS */
router.get("/:id", async (req, res) => {
  try {
    // Try CareerGuide first (has detailed roadmaps)
    let subject = await CareerGuide.findById(req.params.id);
    
    // Fallback to Subject if not found
    if (!subject) {
      subject = await Subject.findById(req.params.id);
    }
    
    if (!subject) {
      return res.status(404).json({ message: "Subject not found" });
    }
    
    res.status(200).json(subject);
  } catch (error) {
    console.error("GET SUBJECT DETAILS ERROR:", error);
    res.status(500).json({ message: error.message || "Server error" });
  }
});

/* ADD SUBJECT TO USER INTERESTS */
router.post("/interested/:id", async (req, res) => {
  const { userId } = req.body;

  try {
    if (!userId) {
      return res.status(400).json({ message: "User ID is required" });
    }

    // Try CareerGuide first
    let subject = await CareerGuide.findById(req.params.id);
    if (!subject) {
      subject = await Subject.findById(req.params.id);
    }
    
    if (!subject) {
      return res.status(404).json({ message: "Subject not found" });
    }

    const user = await User.findByIdAndUpdate(
      userId,
      { $addToSet: { interests: subject.name } },
      { new: true }
    );

    res.status(200).json({ message: "Subject added to interests", user });
  } catch (error) {
    console.error("ADD INTEREST ERROR:", error);
    res.status(500).json({ message: error.message || "Server error" });
  }
});

module.exports = router;
