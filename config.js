// ─────────────────────────────────────────────────────────────────────────────
// config.js — Edit this file to personalize your academic homepage.
// No HTML/CSS knowledge required.
// ─────────────────────────────────────────────────────────────────────────────

const USER_CONFIG = {
  name:       "Sophia Knapp",
  initials:   "SK",
  role:       "Honors Undergraduate Student in Statistics & Data Science",
  university: "UCLA",
  email:      "ohsknapp@g.ucla.edu",
  bio:        "Minor in Environmental Systems & Society and Geographic Information Systems & Technology.",
  photo:      "photo.JPG",   // optional: path to your photo, e.g. "assets/photo.jpg"

  stats: [
    { value: "10+",  label: "Publications" },
    { value: "200+", label: "Citations" },
    { value: "5+",   label: "Projects" },
  ],

  links: {
    linkedin: "https://linkedin.com/in/sknapp27",
    github:  "https://github.com/oh-snapp",
    twitter: "",          // leave empty to hide
    cv:      "Resume - Sophia Knapp.pdf",
  },

  publications: [
    {
      year:     2025,
      title:    "Your Paper Title Here",
      authors:  "Your Name, Co-Author 1, Co-Author 2",
      venue:    "Conference / Journal Name 2025",
      links:    { pdf: "#", code: "#" },
      abstract: "A brief summary of your paper's contributions and findings.",
    },
    {
      year:     2024,
      title:    "Another Paper Title",
      authors:  "Your Name, Co-Author 1",
      venue:    "Conference / Journal Name 2024",
      links:    { pdf: "#" },
      abstract: "",
    },
  ],

  projects: [
    {
      name: "Predicting Skin Cancer Status",
      desc: "Introduction to Statistical Models and Data Mining class project. Predicting skin cancer status through statistical models and machine learning. In particular, we utilized logistic regression, principal component regression, and partial least squares regression models with elastic net for regularization.",
      tags: ["Python", "PyTorch"],
      url:  "#",
    },

    {
      name: "Conservation in Cambodia's Tatai Wildlife Sanctuary",
      desc: "A remote sensing project looking into conservation progress and activity around the Tatai Wildlife Sanctuary. Created a time series NDVI and traffic analysis, and researched activity and plans within and around the Tatai and Cardamom rainforest region.",
      tags: ["Python", "PyTorch"],
      url:  "#",
    },
    
    {
      name: "Spotify Data Visualizations",
      desc: "Working with 9 other students to visualize and model a Spotify dataset of 1686 songs to offer accurate recommendations and music genres that a given playlist or user would enjoy.",
      tags: ["Python", "PyTorch"],
      url:  "#",
    },

    {
      name: "Fiat Ludum Game Jam - 1st Place",
      desc: "Worked in a team of four to design and build a game in 72 hours. All assets were completely original. Contributed to storyboarding, dialogue, design, and drawing backgrounds and assets.",
      tags: ["Python", "PyTorch"],
      url:  "#",
    },

    {
      name: "Valley of Emnity - Concept Artist & Asset Artist",
      desc: "Tarot-based cowboy multiplayer party game. Created concept art for 3 characters, designed 1 tarot card, and created art for 2 minigames.",
      tags: ["Python", "PyTorch"],
      url:  "#",
    },
  ],

  news: [
    { date: "2025.01", badge: "New",   text: "Paper accepted at Conference 2025!" },
    { date: "2024.09", badge: "Award", text: "Received fellowship / award." },
  ],

  education: [
    { period: "2023–2027", degree: "B.S. in Statistics & Data Science", institution: "UCLA" },
    { period: "Summer 2024",    degree: "Study Abroad in Nantes, France",  institution: "UCLA" },
    { period: "2019-2023",    degree: "Valedictorian",  institution: "Mercy High School Burlingame" },
  ],

  experience: [
    { period: "Fall 2025 - Present", role: "Research Assistant", institution: "UCLA Residential Life" },
    { period: "Fall 2025 - Present", role: "Bonnie Reiss Fellow - Sustainable Food", institution: "UCOP Bonnie Reiss Climate Action Fellowship" },
    { period: "Fall 2026 - Present", role: "President & Finance Coordinator", institution: "Gamers Without Labels" },
    { period: "Fall 2025 - Present", role: "Marketing Director", institution: "National Student Data Corps at UCLA" },
    { period: "Winter 2024 - Spring 2026", role: "Marketing Director", institution: "ACM at UCLA Board" },
    { period: "Summer 2024 - Summer 2025", role: "Archery Instructor", institution: "Kings Mountain Archery" },
  ],
};
