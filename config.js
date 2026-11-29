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
  photo:      "photo.jpg",   // optional: path to your photo, e.g. "assets/photo.jpg"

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
      name: "Project Name",
      desc: "Brief description of your project and its impact.",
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
    { period: "Summer 2024", role: "Research Intern", institution: "Research Lab / Company" },
  ],
};
