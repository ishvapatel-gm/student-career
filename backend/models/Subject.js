const mongoose = require("mongoose");

const SubjectSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true
  },
  photo: {
    type: String,
    default: "https://via.placeholder.com/200?text=Subject"
  },
  description: {
    type: String,
    default: ""
  },
  roadmap: {
    type: String,
    default: ""
  },
  youtubeChannels: [{
    name: String,
    url: String
  }],
  notes: [{
    title: String,
    link: String
  }],
  books: [{
    title: String,
    author: String,
    link: String
  }],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Subject", SubjectSchema);
