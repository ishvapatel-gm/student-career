const mongoose = require("mongoose");

const stepSchema = new mongoose.Schema({
  title: String,
  description: String
});

const detailedRoadmapSchema = new mongoose.Schema({
  steps: [stepSchema],
  skills: [String],
  tools: [String],
  projects: [String],
  youtubeChannels: [
    {
      name: String,
      url: String
    }
  ],
  books: [
    {
      title: String,
      author: String,
      link: String
    }
  ]
});

const careerGuideSchema = new mongoose.Schema({
  name: String,
  description: String,
  photo: String,
  roadmap: String,
  detailedRoadmap: detailedRoadmapSchema,
  youtubeChannels: [
    {
      name: String,
      url: String
    }
  ],
  notes: [
    {
      title: String,
      link: String
    }
  ],
  books: [
    {
      title: String,
      author: String,
      link: String
    }
  ]
});

module.exports = mongoose.model("CareerGuide", careerGuideSchema, "careergguides");
