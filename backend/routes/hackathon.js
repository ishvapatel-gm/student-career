const express = require("express");
const Hackathon = require("../models/Hackathon");

const router = express.Router();

/* GET ALL HACKATHONS WITH FILTERS */
router.get("/", async (req, res) => {
  try {
    const { location, subject, level, platform } = req.query;
    let filter = {};

    if (location) {
      filter.location = new RegExp(location, "i");
    }
    if (subject) {
      filter.subject = { $in: [new RegExp(subject, "i")] };
    }
    if (level) {
      filter.level = level;
    }
    if (platform) {
      filter.platform = platform;
    }

    const hackathons = await Hackathon.find(filter).sort({ startDate: -1 });
    res.status(200).json(hackathons);
  } catch (error) {
    console.error("GET HACKATHONS ERROR:", error);
    res.status(500).json({ message: error.message || "Server error" });
  }
});

/* GET SINGLE HACKATHON DETAILS */
router.get("/:id", async (req, res) => {
  try {
    const hackathon = await Hackathon.findById(req.params.id);
    if (!hackathon) {
      return res.status(404).json({ message: "Hackathon not found" });
    }
    res.status(200).json(hackathon);
  } catch (error) {
    console.error("GET HACKATHON DETAILS ERROR:", error);
    res.status(500).json({ message: error.message || "Server error" });
  }
});

/* GET UNIQUE LOCATIONS */
router.get("/locations/all", async (req, res) => {
  try {
    const locations = await Hackathon.distinct("location");
    res.status(200).json(locations);
  } catch (error) {
    console.error("GET LOCATIONS ERROR:", error);
    res.status(500).json({ message: error.message || "Server error" });
  }
});

/* GET UNIQUE SUBJECTS */
router.get("/subjects/all", async (req, res) => {
  try {
    const subjects = await Hackathon.distinct("subject");
    res.status(200).json(subjects.flat());
  } catch (error) {
    console.error("GET SUBJECTS ERROR:", error);
    res.status(500).json({ message: error.message || "Server error" });
  }
});

module.exports = router;
