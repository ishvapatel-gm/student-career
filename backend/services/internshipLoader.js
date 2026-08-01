const Internship = require("../models/Internship");

async function loadSampleInternships() {
  try {
    console.log("🔄 Loading sample internship data...");
    
    // Clear old internship data
    await Internship.deleteMany({});
    
    const now = new Date();
    const sampleInternships = [
      {
        title: "Frontend Developer Intern",
        company: "Tech Startup XYZ",
        location: "Bangalore",
        duration: "3 months",
        skills: ["React", "JavaScript", "CSS"],
        stipend: "₹15,000/month",
        description: "Work on modern web applications using React. Contribute to UI/UX improvements.",
        requirements: ["HTML/CSS knowledge", "JavaScript basics", "Willingness to learn"],
        source: "LinkedIn",
        applyLink: "https://www.linkedin.com/jobs/search/?keywords=Frontend%20Developer%20Internship&location=Bangalore",
        deadline: new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000)
      },
      {
        title: "Data Science Intern",
        company: "Analytics Company ABC",
        location: "Mumbai",
        duration: "6 months",
        skills: ["Python", "Data Science", "Machine Learning"],
        stipend: "₹20,000/month",
        description: "Work with real datasets. Build ML models and analyze data trends.",
        requirements: ["Python proficiency", "Statistics knowledge", "ML basics"],
        source: "Internshala",
        applyLink: "https://internshala.com/internships/search?skill=Data%20Science",
        deadline: new Date(now.getTime() + 45 * 24 * 60 * 60 * 1000)
      },
      {
        title: "Full Stack Developer Intern",
        company: "Web Solutions Ltd",
        location: "Delhi",
        duration: "4 months",
        skills: ["JavaScript", "Node.js", "MongoDB", "React"],
        stipend: "₹18,000/month",
        description: "Develop full-stack web applications. Work on both frontend and backend.",
        requirements: ["MERN stack basics", "Git knowledge", "REST API understanding"],
        source: "LinkedIn",
        applyLink: "https://www.linkedin.com/jobs/search/?keywords=Full%20Stack%20Developer%20Internship&location=Delhi",
        deadline: new Date(now.getTime() + 35 * 24 * 60 * 60 * 1000)
      },
      {
        title: "Mobile App Developer Intern",
        company: "Mobile Apps Inc",
        location: "Hyderabad",
        duration: "3 months",
        skills: ["React Native", "JavaScript", "Mobile Development"],
        stipend: "₹16,000/month",
        description: "Develop cross-platform mobile applications using React Native.",
        requirements: ["React Native basics", "JavaScript proficiency", "Mobile development interest"],
        source: "Internshala",
        applyLink: "https://internshala.com/internships/search?skill=React%20Native",
        deadline: new Date(now.getTime() + 40 * 24 * 60 * 60 * 1000)
      },
      {
        title: "Cloud Engineering Intern",
        company: "Cloud Services Co",
        location: "Pune",
        duration: "5 months",
        skills: ["AWS", "Cloud Computing", "DevOps"],
        stipend: "₹22,000/month",
        description: "Work on cloud infrastructure and deployment. Learn DevOps practices.",
        requirements: ["Cloud basics", "Linux knowledge", "DevOps interest"],
        source: "Government",
        applyLink: "https://internshala.com/internships/search?skill=AWS",
        deadline: new Date(now.getTime() + 50 * 24 * 60 * 60 * 1000)
      },
      {
        title: "UI/UX Design Intern",
        company: "Design Studios",
        location: "Online",
        duration: "3 months",
        skills: ["Figma", "UI Design", "UX Design"],
        stipend: "₹12,000/month",
        description: "Design beautiful user interfaces. Learn UX principles and best practices.",
        requirements: ["Design tool knowledge", "Creativity", "Communication skills"],
        source: "LinkedIn",
        applyLink: "https://www.linkedin.com/jobs/search/?keywords=UI%20UX%20Designer%20Internship",
        deadline: new Date(now.getTime() + 25 * 24 * 60 * 60 * 1000)
      },
      {
        title: "DevOps Engineer Intern",
        company: "Infrastructure Tech",
        location: "Bangalore",
        duration: "4 months",
        skills: ["Docker", "Kubernetes", "DevOps", "Linux"],
        stipend: "₹19,000/month",
        description: "Work with containerization and orchestration. Learn modern DevOps tools.",
        requirements: ["Linux basics", "Docker understanding", "Shell scripting"],
        source: "Internshala",
        applyLink: "https://internshala.com/internships/search?skill=DevOps",
        deadline: new Date(now.getTime() + 42 * 24 * 60 * 60 * 1000)
      },
      {
        title: "AI/ML Engineer Intern",
        company: "AI Research Lab",
        location: "Online",
        duration: "6 months",
        skills: ["Python", "AI", "Machine Learning", "TensorFlow"],
        stipend: "₹23,000/month",
        description: "Research and develop AI models. Contribute to cutting-edge AI projects.",
        requirements: ["Python expertise", "ML algorithms knowledge", "Mathematics background"],
        source: "LinkedIn",
        applyLink: "https://www.linkedin.com/jobs/search/?keywords=AI%20ML%20Engineer%20Internship",
        deadline: new Date(now.getTime() + 60 * 24 * 60 * 60 * 1000)
      }
    ];

    let addedCount = 0;
    for (const internship of sampleInternships) {
      const exists = await Internship.findOne({ title: internship.title, company: internship.company });
      if (!exists) {
        await Internship.create(internship);
        addedCount++;
        console.log(`✅ Added: ${internship.title}`);
      }
    }

    console.log(`✅ Internship data loaded! Added: ${addedCount}, Total: ${await Internship.countDocuments()}\n`);
  } catch (error) {
    console.error("❌ Error loading internships:", error.message);
  }
}

module.exports = {
  loadSampleInternships
};
