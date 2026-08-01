const CareerGuide = require("../models/CareerGuide");

const detailedRoadmapsData = [
  {
    name: "Software Developer / Software Engineer",
    description: "Core Skills: Programming (C++ / Java / Python), DSA, OOP, Git",
    photo: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=300&fit=crop",
    roadmap: "1. Learn one main language (Java or C++)\n2. Master DSA + OOP\n3. Build small console + backend projects\n4. Practice coding platforms",
    detailedRoadmap: {
      steps: [
        {
          title: "Choose & Learn Main Language",
          description: "Select C++ or Java. Learn syntax, loops, functions, and basic OOP concepts (class, object, inheritance)."
        },
        {
          title: "Master Data Structures & Algorithms",
          description: "Arrays, Strings, Linked List, Stack, Queue, Recursion, Trees, Graphs, Sorting, Searching."
        },
        {
          title: "Core CS Fundamentals",
          description: "DBMS (keys, normalization), OS (process, memory), Computer Networks (basics)."
        },
        {
          title: "Practice & Build Projects",
          description: "Solve DSA problems daily on LeetCode. Build 2-3 projects like Student Management System and Online Quiz System."
        },
        {
          title: "Interview Preparation",
          description: "Mock interviews, System design basics, Behavioral questions."
        }
      ],
      skills: [
        "Programming (C++/Java/Python)",
        "Data Structures & Algorithms",
        "Object-Oriented Programming (OOP)",
        "Git & Version Control",
        "Basic OS & DBMS",
        "Problem Solving"
      ],
      tools: [
        "Git/GitHub",
        "VS Code",
        "Linux/Terminal",
        "LeetCode",
        "GeeksforGeeks"
      ],
      projects: [
        "Student Management System (CRUD)",
        "Online Quiz System (Backend focused)",
        "Bank Management System",
        "Library Management System"
      ],
      youtubeChannels: [
        { name: "Apna College", url: "https://www.youtube.com/c/ApnaCollege" },
        { name: "Love Babbar", url: "https://www.youtube.com/c/LoveBabbar1" },
        { name: "Kunal Kushwaha", url: "https://www.youtube.com/c/KunalKushwaha" }
      ],
      books: [
        { title: "Cracking the Coding Interview", author: "Gayle Laakmann McDowell", link: "https://www.crackingthecodinginterview.com/" },
        { title: "Introduction to Algorithms", author: "Cormen, Leiserson, Rivest, Stein", link: "https://mitpress.mit.edu/9780262033848/" }
      ]
    },
    youtubeChannels: [
      { name: "Apna College", url: "https://www.youtube.com/c/ApnaCollege" },
      { name: "Love Babbar", url: "https://www.youtube.com/c/LoveBabbar1" }
    ],
    notes: [
      { title: "GeeksforGeeks DSA", link: "https://www.geeksforgeeks.org/data-structures/" },
      { title: "LeetCode Problems", link: "https://www.leetcode.com/" }
    ],
    books: [
      { title: "Cracking the Coding Interview", author: "Gayle Laakmann McDowell", link: "https://www.crackingthecodinginterview.com/" }
    ]
  },
  {
    name: "Web Developer (Frontend / Backend / Full Stack)",
    description: "HTML, CSS, JavaScript, Node.js, MongoDB, MySQL",
    photo: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=300&fit=crop",
    roadmap: "1. HTML + CSS (responsive design)\n2. JavaScript (DOM, fetch API)\n3. Backend + Database\n4. Full-stack integration",
    detailedRoadmap: {
      steps: [
        {
          title: "Master HTML & CSS",
          description: "Forms, tables, layouts. Learn Flexbox, Grid, Responsive design for mobile devices."
        },
        {
          title: "JavaScript Fundamentals",
          description: "Variables, functions, DOM manipulation, Fetch API, ES6+ features."
        },
        {
          title: "Backend Development",
          description: "Learn Node.js and Express. Handle authentication, sessions, and routing."
        },
        {
          title: "Database Integration",
          description: "MySQL or MongoDB. Learn CRUD operations, relationships, and optimization."
        },
        {
          title: "Full Stack Project & Deployment",
          description: "Connect frontend + backend. Deploy on Heroku, Netlify, or AWS."
        }
      ],
      skills: [
        "HTML5 & CSS3",
        "JavaScript (ES6+)",
        "Responsive Design",
        "React or Vue.js",
        "Node.js & Express",
        "Database Design (SQL/NoSQL)",
        "REST API Development",
        "Authentication & Security"
      ],
      tools: [
        "VS Code",
        "GitHub",
        "Postman",
        "MongoDB/MySQL",
        "Node.js",
        "Git"
      ],
      projects: [
        "Personal Expense Tracker",
        "E-commerce Website",
        "Social Media App",
        "Blogging Platform",
        "Task Management App"
      ],
      youtubeChannels: [
        { name: "Traversy Media", url: "https://www.youtube.com/c/TraversyMedia" },
        { name: "Thapa Technical", url: "https://www.youtube.com/c/ThapaTechnical" },
        { name: "CodeWithHarry", url: "https://www.youtube.com/c/CodeWithHarry" }
      ],
      books: [
        { title: "Eloquent JavaScript", author: "Marijn Haverbeke", link: "https://eloquentjavascript.net/" },
        { title: "You Don't Know JS", author: "Kyle Simpson", link: "https://github.com/getify/You-Dont-Know-JS" }
      ]
    },
    youtubeChannels: [
      { name: "Traversy Media", url: "https://www.youtube.com/c/TraversyMedia" },
      { name: "Thapa Technical", url: "https://www.youtube.com/c/ThapaTechnical" }
    ],
    notes: [
      { title: "MDN Web Docs", link: "https://developer.mozilla.org/" },
      { title: "W3Schools", link: "https://www.w3schools.com/" }
    ],
    books: [
      { title: "Eloquent JavaScript", author: "Marijn Haverbeke", link: "https://eloquentjavascript.net/" }
    ]
  },
  {
    name: "Machine Learning Engineer",
    description: "Python, Statistics, ML Algorithms, Data Science",
    photo: "https://images.unsplash.com/photo-1516321318423-f06f70991ca3?w=400&h=300&fit=crop",
    roadmap: "1. Python + math basics\n2. Data handling\n3. ML models\n4. Model evaluation",
    detailedRoadmap: {
      steps: [
        {
          title: "Python Programming Foundation",
          description: "Learn Python basics - loops, functions, and libraries like NumPy and Pandas."
        },
        {
          title: "Mathematics for ML",
          description: "Statistics, Linear algebra, Probability - essential for understanding ML algorithms."
        },
        {
          title: "Data Handling & Exploration",
          description: "Data cleaning, preprocessing with Pandas, visualization with Matplotlib and Seaborn."
        },
        {
          title: "ML Algorithms & Models",
          description: "Regression, Classification, Clustering. Learn from Scikit-learn library."
        },
        {
          title: "Model Evaluation & Deployment",
          description: "Cross-validation, hyperparameter tuning, model deployment with Flask."
        }
      ],
      skills: [
        "Python Programming",
        "Linear Algebra",
        "Statistics & Probability",
        "Data Preprocessing",
        "Supervised Learning",
        "Unsupervised Learning",
        "Model Evaluation",
        "Data Visualization"
      ],
      tools: [
        "Python",
        "Jupyter Notebook",
        "NumPy",
        "Pandas",
        "Scikit-learn",
        "Matplotlib",
        "Kaggle"
      ],
      projects: [
        "House Price Prediction",
        "Spam Email Classifier",
        "Customer Segmentation",
        "Iris Flower Classification",
        "Movie Recommendation System"
      ],
      youtubeChannels: [
        { name: "Krish Naik", url: "https://www.youtube.com/c/KrishNaik" },
        { name: "StatQuest", url: "https://www.youtube.com/c/joshstarmer" },
        { name: "CodeBasics", url: "https://www.youtube.com/c/codebasics" }
      ],
      books: [
        { title: "Hands-On Machine Learning", author: "Aurélien Géron", link: "https://www.oreilly.com/library/view/hands-on-machine-learning/9781492032632/" },
        { title: "Pattern Recognition and Machine Learning", author: "Christopher M. Bishop", link: "https://www.springer.com/gp/book/9780387310732" }
      ]
    },
    youtubeChannels: [
      { name: "Krish Naik", url: "https://www.youtube.com/c/KrishNaik" },
      { name: "CodeBasics", url: "https://www.youtube.com/c/codebasics" }
    ],
    notes: [
      { title: "Kaggle Datasets", link: "https://www.kaggle.com/datasets" },
      { title: "Scikit-learn Documentation", link: "https://scikit-learn.org/" }
    ],
    books: [
      { title: "Hands-On Machine Learning", author: "Aurélien Géron", link: "https://www.oreilly.com/library/view/hands-on-machine-learning/9781492032632/" }
    ]
  },
  {
    name: "AI Engineer",
    description: "Deep Learning, NLP, Computer Vision, TensorFlow, PyTorch",
    photo: "https://images.unsplash.com/photo-1677442d019cecf3d4e3d84a8d36d7e2?w=400&h=300&fit=crop",
    roadmap: "1. ML fundamentals\n2. Neural networks\n3. Deep learning\n4. AI applications",
    detailedRoadmap: {
      steps: [
        {
          title: "Machine Learning Foundation",
          description: "Master ML fundamentals - supervised and unsupervised learning concepts."
        },
        {
          title: "Neural Networks Basics",
          description: "Understand perceptrons, activation functions, backpropagation, and network architecture."
        },
        {
          title: "Deep Learning & Frameworks",
          description: "Learn TensorFlow and PyTorch. Build CNNs, RNNs, and other architectures."
        },
        {
          title: "Specialization Path",
          description: "Choose NLP (Natural Language Processing) or Computer Vision and go deeper."
        },
        {
          title: "AI Projects & Optimization",
          description: "Build real-world AI applications, model optimization, and research."
        }
      ],
      skills: [
        "Machine Learning",
        "Neural Networks",
        "Deep Learning",
        "TensorFlow/PyTorch",
        "CNN & RNN",
        "NLP",
        "Computer Vision",
        "Data Science"
      ],
      tools: [
        "Python",
        "TensorFlow",
        "PyTorch",
        "Keras",
        "OpenCV",
        "Jupyter Notebook"
      ],
      projects: [
        "Face Recognition System",
        "Chatbot using NLP",
        "Image Classification",
        "Sentiment Analysis",
        "Object Detection"
      ],
      youtubeChannels: [
        { name: "DeepLearningAI", url: "https://www.youtube.com/c/Deeplearning_ai" },
        { name: "Sentdex", url: "https://www.youtube.com/c/sentdex" },
        { name: "Krish Naik", url: "https://www.youtube.com/c/KrishNaik" }
      ],
      books: [
        { title: "Artificial Intelligence: A Modern Approach", author: "Russell & Norvig", link: "https://www.pearson.com/en-us/subject-catalog/p/artificial-intelligence-a-modern-approach/P200000003176" },
        { title: "Deep Learning", author: "Goodfellow, Bengio, Courville", link: "https://www.deeplearningbook.org/" }
      ]
    },
    youtubeChannels: [
      { name: "DeepLearningAI", url: "https://www.youtube.com/c/Deeplearning_ai" },
      { name: "Krish Naik", url: "https://www.youtube.com/c/KrishNaik" }
    ],
    notes: [
      { title: "Coursera AI Courses", link: "https://www.coursera.org/learn/machine-learning" },
      { title: "Fast.ai", link: "https://www.fast.ai/" }
    ],
    books: [
      { title: "Deep Learning", author: "Goodfellow, Bengio, Courville", link: "https://www.deeplearningbook.org/" }
    ]
  },
  {
    name: "UI/UX Designer",
    description: "Design Principles, User Research, Figma, Adobe XD, Prototyping",
    photo: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=300&fit=crop",
    roadmap: "1. UI basics & color theory\n2. UX research\n3. Wireframes → prototypes\n4. Portfolio building",
    detailedRoadmap: {
      steps: [
        {
          title: "Design Fundamentals",
          description: "Learn color theory, typography, visual hierarchy, and composition principles."
        },
        {
          title: "UX Research Basics",
          description: "User personas, user interviews, competitor analysis, and empathy mapping."
        },
        {
          title: "Wireframing & Prototyping",
          description: "Low-fidelity wireframes → High-fidelity prototypes using Figma or Adobe XD."
        },
        {
          title: "Interactive Design",
          description: "Micro-interactions, animations, and user flows for better engagement."
        },
        {
          title: "Portfolio & Case Studies",
          description: "Build portfolio showcasing design decisions and problem-solving approach."
        }
      ],
      skills: [
        "Design Principles",
        "Color Theory",
        "Typography",
        "User Research",
        "Wireframing",
        "Prototyping",
        "Interactive Design",
        "Visual Hierarchy",
        "Accessibility Design"
      ],
      tools: [
        "Figma",
        "Adobe XD",
        "Sketch",
        "InVision",
        "Pen & Paper"
      ],
      projects: [
        "Mobile App UI Design",
        "Website Redesign Case Study",
        "E-commerce Platform Design",
        "Social Media App Redesign",
        "Dashboard Design"
      ],
      youtubeChannels: [
        { name: "DesignCourse", url: "https://www.youtube.com/c/DesignCourse" },
        { name: "Flux Academy", url: "https://www.youtube.com/c/FluxAcademy" },
        { name: "Jesse Showalter", url: "https://www.youtube.com/c/JesseShowalter" }
      ],
      books: [
        { title: "Don't Make Me Think", author: "Steve Krug", link: "https://www.sensible.com/dmmt.html" },
        { title: "The Design of Everyday Things", author: "Donald Norman", link: "https://mitpress.mit.edu/9780262525671/" }
      ]
    },
    youtubeChannels: [
      { name: "DesignCourse", url: "https://www.youtube.com/c/DesignCourse" },
      { name: "Flux Academy", url: "https://www.youtube.com/c/FluxAcademy" }
    ],
    notes: [
      { title: "Figma Community", link: "https://www.figma.com/community/" },
      { title: "Design Laws", link: "https://lawsofux.com/" }
    ],
    books: [
      { title: "Don't Make Me Think", author: "Steve Krug", link: "https://www.sensible.com/dmmt.html" }
    ]
  },
  {
    name: "Game Developer",
    description: "C#, Unity, Unreal Engine, Game Physics, Game Design",
    photo: "https://images.unsplash.com/photo-1535016120754-fd45c1d54fbb?w=400&h=300&fit=crop",
    roadmap: "1. Learn C# basics\n2. Unity fundamentals\n3. Game mechanics & physics\n4. Publish small games",
    detailedRoadmap: {
      steps: [
        {
          title: "Learn C# Programming",
          description: "C# basics, OOP concepts, and understanding game logic principles."
        },
        {
          title: "Unity Fundamentals",
          description: "Game Objects, Scenes, Components, Inspector, and game loop understanding."
        },
        {
          title: "Game Mechanics & Physics",
          description: "Colliders, rigidbodies, player movement, physics simulation, and gameplay mechanics."
        },
        {
          title: "Build 2D Games",
          description: "Create a 2D platformer and endless runner game with complete game loop."
        },
        {
          title: "3D Games & Publishing",
          description: "Move to 3D development, optimize performance, and publish to platforms."
        }
      ],
      skills: [
        "C# Programming",
        "Unity Engine",
        "Game Physics",
        "Game Design",
        "Level Design",
        "Sound & Music Integration",
        "Performance Optimization",
        "AI for Games"
      ],
      tools: [
        "Unity",
        "Visual Studio",
        "Blender (3D Models)",
        "FMOD (Audio)",
        "Git"
      ],
      projects: [
        "2D Platformer Game",
        "Endless Runner Game",
        "Puzzle Game",
        "Multiplayer Game",
        "3D Adventure Game"
      ],
      youtubeChannels: [
        { name: "Brackeys", url: "https://www.youtube.com/c/Brackeys" },
        { name: "Code Monkey", url: "https://www.youtube.com/c/CodeMonkeyUnity" },
        { name: "Blackthornprod", url: "https://www.youtube.com/c/Blackthornprod" }
      ],
      books: [
        { title: "Game Programming Patterns", author: "Robert Nystrom", link: "https://gameprogrammingpatterns.com/" },
        { title: "Game Engine Architecture", author: "Jason Gregory", link: "https://www.amazon.com/Game-Engine-Architecture-Jason-Gregory/dp/1138035459" }
      ]
    },
    youtubeChannels: [
      { name: "Brackeys", url: "https://www.youtube.com/c/Brackeys" },
      { name: "Code Monkey", url: "https://www.youtube.com/c/CodeMonkeyUnity" }
    ],
    notes: [
      { title: "Unity Learn", link: "https://learn.unity.com/" },
      { title: "Unity Documentation", link: "https://docs.unity3d.com/" }
    ],
    books: [
      { title: "Game Programming Patterns", author: "Robert Nystrom", link: "https://gameprogrammingpatterns.com/" }
    ]
  },
  {
    name: "Business Analyst (Tech-based)",
    description: "Data Analysis, SQL, Power BI, Excel, Business Understanding",
    photo: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop",
    roadmap: "1. Excel + SQL\n2. Data visualization\n3. Business case studies\n4. Dashboard creation",
    detailedRoadmap: {
      steps: [
        {
          title: "Excel Mastery",
          description: "Formulas, VLOOKUP, Pivot Tables, Data Cleaning, and advanced functions."
        },
        {
          title: "SQL Fundamentals",
          description: "SELECT, WHERE, JOINs, Aggregation functions, and query optimization."
        },
        {
          title: "Data Visualization",
          description: "Charts, graphs, and dashboards using Power BI or Tableau."
        },
        {
          title: "Business Case Studies",
          description: "Analyze real business problems, identify patterns, and propose solutions."
        },
        {
          title: "Dashboard Creation & Storytelling",
          description: "Build interactive dashboards and present insights effectively."
        }
      ],
      skills: [
        "Excel Advanced",
        "SQL Queries",
        "Data Analysis",
        "Data Visualization",
        "Business Understanding",
        "Statistical Analysis",
        "Report Writing",
        "Stakeholder Communication"
      ],
      tools: [
        "Excel",
        "SQL (MySQL/PostgreSQL)",
        "Power BI",
        "Tableau",
        "Google Analytics"
      ],
      projects: [
        "Sales Data Analysis Dashboard",
        "Customer Churn Analysis",
        "Revenue Trend Analysis",
        "Marketing Performance Report",
        "Inventory Management Dashboard"
      ],
      youtubeChannels: [
        { name: "CodeBasics", url: "https://www.youtube.com/c/codebasics" },
        { name: "Alex The Analyst", url: "https://www.youtube.com/c/AlexTheAnalyst" },
        { name: "Simplilearn", url: "https://www.youtube.com/c/SimplilearnOfficial" }
      ],
      books: [
        { title: "Lean Analytics", author: "Alistair Croll & Benjamin Yoskovitz", link: "https://www.leananalytics.com/" },
        { title: "Business Analysis for Dummies", author: "Kupe Kupersmith", link: "https://www.wiley.com/en-us/Business+Analysis+For+Dummies-p-9781118926025" }
      ]
    },
    youtubeChannels: [
      { name: "CodeBasics", url: "https://www.youtube.com/c/codebasics" },
      { name: "Alex The Analyst", url: "https://www.youtube.com/c/AlexTheAnalyst" }
    ],
    notes: [
      { title: "Kaggle Business Datasets", link: "https://www.kaggle.com/datasets" },
      { title: "Power BI Tutorials", link: "https://www.microsoft.com/en-us/power-bi/getting-started" }
    ],
    books: [
      { title: "Business Analysis for Dummies", author: "Kupe Kupersmith", link: "https://www.wiley.com/en-us/Business+Analysis+For+Dummies-p-9781118926025" }
    ]
  },
  {
    name: "Database Administrator (DBA)",
    description: "SQL, Database Design, Performance Tuning, Security, MySQL/Oracle",
    photo: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=300&fit=crop",
    roadmap: "1. SQL basics\n2. Database design\n3. Optimization & security\n4. Real-world databases",
    detailedRoadmap: {
      steps: [
        {
          title: "SQL Fundamentals",
          description: "SELECT, INSERT, UPDATE, DELETE, JOINs, Subqueries, and aggregate functions."
        },
        {
          title: "Database Design",
          description: "ER diagrams, Normalization (1NF, 2NF, 3NF), and relationships between tables."
        },
        {
          title: "Advanced SQL & Optimization",
          description: "Indexing, Query optimization, Views, Stored procedures, and Transactions."
        },
        {
          title: "Security & Backup",
          description: "User roles, permissions, data security, backup strategies, and recovery."
        },
        {
          title: "Database Administration",
          description: "Manage large databases, monitor performance, handle real-world scenarios."
        }
      ],
      skills: [
        "SQL Queries",
        "Database Design",
        "Normalization",
        "Performance Tuning",
        "Indexing",
        "Backup & Recovery",
        "Security Management",
        "Data Integrity"
      ],
      tools: [
        "MySQL",
        "PostgreSQL",
        "Oracle Database",
        "MongoDB",
        "SQL Server Management Studio"
      ],
      projects: [
        "College Database System",
        "Banking Database Management",
        "Hospital Management System",
        "E-commerce Database",
        "Human Resource Management System"
      ],
      youtubeChannels: [
        { name: "TechTFQ", url: "https://www.youtube.com/c/TechTFQ" },
        { name: "Edureka", url: "https://www.youtube.com/c/edurekaIN" },
        { name: "SQL Authority", url: "https://www.youtube.com/c/SQLAuthority" }
      ],
      books: [
        { title: "Database System Concepts", author: "Silberschatz, Korth, Sudarshan", link: "https://www.db-book.com/" },
        { title: "SQL Performance Explained", author: "Markus Winand", link: "https://sql-performance-explained.com/" }
      ]
    },
    youtubeChannels: [
      { name: "TechTFQ", url: "https://www.youtube.com/c/TechTFQ" },
      { name: "SQL Authority", url: "https://www.youtube.com/c/SQLAuthority" }
    ],
    notes: [
      { title: "MySQL Official Documentation", link: "https://dev.mysql.com/doc/" },
      { title: "PostgreSQL Documentation", link: "https://www.postgresql.org/docs/" }
    ],
    books: [
      { title: "Database System Concepts", author: "Silberschatz, Korth, Sudarshan", link: "https://www.db-book.com/" }
    ]
  }
];

async function loadDetailedRoadmaps() {
  try {
    // Clear existing data
    await CareerGuide.deleteMany({});
    
    // Insert new data
    const result = await CareerGuide.insertMany(detailedRoadmapsData);
    console.log(`✅ Loaded ${result.length} detailed roadmaps into database`);
    return result;
  } catch (error) {
    console.error("Error loading detailed roadmaps:", error);
  }
}

module.exports = {
  loadDetailedRoadmaps,
  detailedRoadmapsData
};
