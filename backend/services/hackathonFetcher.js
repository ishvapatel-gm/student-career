const axios = require("axios");
const Hackathon = require("../models/Hackathon");

// Local hackathons provider with realistic data
function getLocalHackathons() {
  const now = new Date();
  return [
    {
      name: "Web Dev Hackathon 2026 - Feb",
      platform: "HackerRank",
      location: "Online",
      subject: ["Web Development"],
      description: "Build amazing responsive web applications in 24 hours. Compete with developers worldwide.",
      startDate: new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000),
      endDate: new Date(now.getTime() + 8 * 24 * 60 * 60 * 1000),
      prize: "$2000",
      link: "https://www.hackerrank.com",
      level: "Beginner",
      registrationOpen: true
    },
    {
      name: "AI & ML Challenge 2026",
      platform: "Kaggle",
      location: "Online",
      subject: ["AI & Machine Learning", "Data Science"],
      description: "Solve cutting-edge machine learning problems. Win prizes and recognition in data science community.",
      startDate: new Date(now.getTime() + 3 * 24 * 60 * 60 * 1000),
      endDate: new Date(now.getTime() + 33 * 24 * 60 * 60 * 1000),
      prize: "$5000",
      link: "https://www.kaggle.com",
      level: "Advanced",
      registrationOpen: true
    },
    {
      name: "Cloud Computing & DevOps Hackathon",
      platform: "GeeksforGeeks",
      location: "India",
      subject: ["Cloud Computing", "DevOps"],
      description: "Build cloud-native applications using AWS, Azure or GCP. Internship opportunities for winners.",
      startDate: new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000),
      endDate: new Date(now.getTime() + 21 * 24 * 60 * 60 * 1000),
      prize: "Internship + $1000",
      link: "https://www.geeksforgeeks.org",
      level: "Intermediate",
      registrationOpen: true
    },
    {
      name: "DevOps Engineering Challenge",
      platform: "DevPost",
      location: "Online",
      subject: ["DevOps", "Cloud Computing"],
      description: "Showcase your DevOps expertise by automating deployment pipelines and infrastructure.",
      startDate: new Date(now.getTime() + 10 * 24 * 60 * 60 * 1000),
      endDate: new Date(now.getTime() + 24 * 24 * 60 * 60 * 1000),
      prize: "$3000",
      link: "https://devpost.com",
      level: "Advanced",
      registrationOpen: true
    },
    {
      name: "Mobile App Development Sprint",
      platform: "HackerEarth",
      location: "Multiple Cities",
      subject: ["Mobile Development"],
      description: "Create innovative iOS or Android applications. Showcase your mobile development skills.",
      startDate: new Date(now.getTime() + 5 * 24 * 60 * 60 * 1000),
      endDate: new Date(now.getTime() + 12 * 24 * 60 * 60 * 1000),
      prize: "$4000",
      link: "https://www.hackerearth.com",
      level: "Intermediate",
      registrationOpen: true
    },
    {
      name: "Cybersecurity CTF Challenge",
      platform: "HackerRank",
      location: "Online",
      subject: ["Cybersecurity"],
      description: "Capture the flag competition. Test your security and hacking skills.",
      startDate: new Date(now.getTime() + 20 * 24 * 60 * 60 * 1000),
      endDate: new Date(now.getTime() + 27 * 24 * 60 * 60 * 1000),
      prize: "$2500",
      link: "https://www.hackerrank.com",
      level: "Advanced",
      registrationOpen: true
    },
    {
      name: "Blockchain & Web3 Hackathon",
      platform: "DevPost",
      location: "Online",
      subject: ["Blockchain", "Web Development"],
      description: "Build decentralized applications using Ethereum, Solana or other blockchain platforms.",
      startDate: new Date(now.getTime() + 8 * 24 * 60 * 60 * 1000),
      endDate: new Date(now.getTime() + 15 * 24 * 60 * 60 * 1000),
      prize: "$6000 + Sponsorship",
      link: "https://devpost.com",
      level: "Advanced",
      registrationOpen: true
    },
    {
      name: "Data Science Bootcamp Challenge",
      platform: "Kaggle",
      location: "Online",
      subject: ["Data Science"],
      description: "Analyze real-world datasets and build predictive models. Perfect for data science beginners.",
      startDate: new Date(now.getTime() + 2 * 24 * 60 * 60 * 1000),
      endDate: new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000),
      prize: "$1500",
      link: "https://www.kaggle.com",
      level: "Beginner",
      registrationOpen: true
    }
  ];
}

// Main function to fetch and update hackathons
async function fetchAndUpdateHackathons() {
  try {
    console.log("\n🔄 Starting hackathon data update...");
    
    const allHackathons = getLocalHackathons();

    // Remove duplicates by name
    const uniqueHacks = Array.from(
      new Map(allHackathons.map(h => [h.name, h])).values()
    );

    console.log(`Found ${uniqueHacks.length} hackathons to process`);

    // Update database
    let addedCount = 0;
    for (const hackathon of uniqueHacks) {
      try {
        // Check if hackathon already exists
        const exists = await Hackathon.findOne({ name: hackathon.name });
        
        if (!exists) {
          await Hackathon.create(hackathon);
          addedCount++;
          console.log(`✅ Added: ${hackathon.name}`);
        }
      } catch (error) {
        console.error(`❌ Error adding ${hackathon.name}:`, error.message);
      }
    }

    // Remove old/expired hackathons (older than 30 days)
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    const deletedCount = await Hackathon.deleteMany({ endDate: { $lt: thirtyDaysAgo } });

    console.log(`✅ Hackathon update completed!`);
    console.log(`   📊 Added: ${addedCount}, Removed expired: ${deletedCount.deletedCount}`);
    console.log(`   Total hackathons in DB: ${await Hackathon.countDocuments()}\n`);

  } catch (error) {
    console.error("\n❌ Error updating hackathons:", error.message);
  }
}

module.exports = {
  fetchAndUpdateHackathons,
  getLocalHackathons
};

