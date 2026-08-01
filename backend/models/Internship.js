const mongoose = require("mongoose");

const InternshipSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  company: {
    type: String,
    required: true
  },
  location: {
    type: String,
    default: "Online"
  },
  duration: {
    type: String,
    default: "3-6 months"
  },
  skills: [{
    type: String
  }],
  stipend: {
    type: String,
    default: "Unpaid / Performance-based"
  },
  description: {
    type: String,
    default: ""
  },
  requirements: [{
    type: String
  }],
  source: {
    type: String,
    enum: ["LinkedIn", "Internshala", "Government", "Other"],
    default: "Other"
  },
  applyLink: {
    type: String,
    required: true
  },
  postedDate: {
    type: Date,
    default: Date.now
  },
  deadline: {
    type: Date
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Internship", InternshipSchema);
