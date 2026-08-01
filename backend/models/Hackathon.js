const mongoose = require("mongoose");

const HackathonSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  platform: {
    type: String,
    enum: ["HackerRank", "GeeksforGeeks", "DevPost", "Kaggle", "HackerEarth", "Codeforces", "Other"],
    default: "Other"
  },
  location: {
    type: String,
    default: "Online"
  },
  subject: {
    type: [String],
    default: []
  },
  description: {
    type: String,
    default: ""
  },
  startDate: {
    type: Date
  },
  endDate: {
    type: Date
  },
  prize: {
    type: String,
    default: "TBD"
  },
  link: {
    type: String,
    required: true
  },
  level: {
    type: String,
    enum: ["Beginner", "Intermediate", "Advanced", "All"],
    default: "All"
  },
  registrationOpen: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Hackathon", HackathonSchema);
