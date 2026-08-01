const express = require("express");
const Internship = require("../models/Internship");

const router = express.Router();

/* GET INTERNSHIPS WITH FILTERS */
router.get("/", async (req, res) => {
  try {
    const { skills, location, source, company } = req.query;
    let filter = {};

    if (location) {
      filter.location = new RegExp(location, "i");
    }
    if (source) {
      filter.source = source;
    }
    if (company) {
      filter.company = new RegExp(company, "i");
    }
    
    // If skills provided, filter by matching any of the provided skills
    if (skills) {
      // Split skills string by comma and trim whitespace
      const skillArray = skills.split(",").map(s => s.trim()).filter(s => s);
      console.log("Filtering by skills:", skillArray);
      
      // Find internships that have at least one of the provided skills
      filter.skills = { $in: skillArray };
    }

    console.log("Filter query:", JSON.stringify(filter));
    const internships = await Internship.find(filter).sort({ postedDate: -1 });
    console.log(`Found ${internships.length} internships`);
    res.status(200).json(internships);
  } catch (error) {
    console.error("GET INTERNSHIPS ERROR:", error);
    res.status(500).json({ message: error.message || "Server error" });
  }
});

/* GET INTERNSHIP BY ID */
router.get("/:id", async (req, res) => {
  try {
    const internship = await Internship.findById(req.params.id);
    if (!internship) {
      return res.status(404).json({ message: "Internship not found" });
    }
    res.status(200).json(internship);
  } catch (error) {
    console.error("GET INTERNSHIP ERROR:", error);
    res.status(500).json({ message: error.message || "Server error" });
  }
});

/* GET UNIQUE LOCATIONS */
router.get("/locations/all", async (req, res) => {
  try {
    const locations = await Internship.distinct("location");
    res.status(200).json(locations);
  } catch (error) {
    console.error("GET LOCATIONS ERROR:", error);
    res.status(500).json({ message: error.message || "Server error" });
  }
});

/* GET UNIQUE SKILLS */
router.get("/skills/all", async (req, res) => {
  try {
    const skills = await Internship.distinct("skills");
    res.status(200).json(skills.flat());
  } catch (error) {
    console.error("GET SKILLS ERROR:", error);
    res.status(500).json({ message: error.message || "Server error" });
  }
});

module.exports = router;
