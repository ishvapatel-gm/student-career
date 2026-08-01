require("dotenv").config();
const express = require("express");
const cors = require("cors");
const cron = require("node-cron");

const connectDB = require("./config/db");
const { fetchAndUpdateHackathons } = require("./services/hackathonFetcher");
const { loadSampleInternships } = require("./services/internshipLoader");
const { loadDetailedRoadmaps } = require("./services/detailedRoadmapLoader");

const app = express();

/* ================= Middleware ================= */

app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
  res.set("Cache-Control", "no-store");
  next();
});

/* ================= Database ================= */

connectDB();

/* ================= Routes ================= */

app.get("/", (req, res) => {
  res.send("Backend Running Successfully 🚀");
});

app.use("/api/auth", require("./routes/auth"));
app.use("/api/subjects", require("./routes/subject"));
app.use("/api/hackathons", require("./routes/hackathon"));
app.use("/api/resume", require("./routes/resume"));
app.use("/api/internships", require("./routes/internship"));

/* ================= Cron Job ================= */

cron.schedule("0 0 * * *", async () => {
  console.log("⏰ Midnight Hackathon Update");
  await fetchAndUpdateHackathons();
});

/* Manual API Trigger */

app.get("/api/update-hackathons", async (req, res) => {
  try {
    await fetchAndUpdateHackathons();
    res.json({ message: "Hackathon update completed" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* ================= Server ================= */

const PORT = process.env.PORT || 5000;

app.listen(PORT, async () => {
  console.log(`Server running on port ${PORT}`);

  console.log("📡 Loading initial data...");
  await fetchAndUpdateHackathons();
  await loadSampleInternships();
  await loadDetailedRoadmaps();
});
