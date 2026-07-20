// ─────────────────────────────────────────────────────────────
// All personal content lives here. Edit this file to make the
// portfolio yours — no need to touch any component.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: "Sujan Khadkathoki",
  role: "Full Stack Developer",
  stack: "MERN",
  tagline:
    "I build fast, accessible web apps end-to-end — from schema to shipped UI.",
  location: "Kathmandu, Nepal",
  email: "sujankhadkathoki173@gmail.com",
  resumeUrl: "/resume.pdf",
  photo: "/profile.jpg",
  socials: {
    github: "https://github.com/SujanKhadkathoki07",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
  },
};

export const about = {
  paragraphs: [
    "I'm a full stack developer who likes owning a feature from database schema to the pixel on screen. Most of my work lives in the MERN stack — MongoDB, Express, React, Node — with REST and the occasional GraphQL layer when it earns its complexity.",
    "I care about code that's easy to delete as much as code that's easy to write: small components, clear data flow, and tests around the parts that would hurt to get wrong.",
    "Outside of work I read changelogs for fun and I'm slowly working through building my own tools instead of reaching for the first npm package.",
  ],
  focus: ["React", "Node.js", "REST APIs", "MongoDB","Express.js","Mysql","Oracle","WordPress","System Design Basics"],
};

export const skills = {
  Frontend: ["React", "JavaScript (ES6+)", "Tailwind CSS", "HTML5 / CSS3", "Redux"],
  Backend: ["Node.js", "Express", "REST APIs", "JWT Auth"],
  Database: ["MongoDB", "Oracle", "MySQL"],
  Tools: ["Git & GitHub", "Postman", "Vite", "Docker (learning)", "Vercel / Render"],
};

export const projects = [
  {
    id: "proj-01",
    name: "American Sign Langauge Detection",
    tagline: "American Sign Language Detection using Yolo-v5",
    description:
      "Real-time American Sign Language Detection using YOLOv5 & CNN. Translates ASL alphabets (A–Z) into text via webcam. Includes interactive learning modules with games/tests. Fast, accurate & user-friendly system for assistive and educational use",
    stack: ["Python", "Streamlit", "PyTorch", "OpenCV", "HTML","CSS","RoboFlow"],
    github: "https://github.com/SujanKhadkathoki07/American-Sign-Language-detection",
    live: "",
    status: "in-progress",
  },
  {
    id: "proj-02",
    name: "Blogging Website",
    tagline: "A blog web application",
    description:
      "Full-stack blogging web application built with PHP, MySQL, HTML, CSS, and JavaScript. Includes user authentication, post management, comments, likes, search, author profiles, and an admin dashboard with complete CRUD functionality",
    stack: ["HTML", "CSS", "JavaScript", "PHP", "MYSql"],
    github: "https://github.com/SujanKhadkathoki07/Blogging-Website",
    live: "",
    status: "shipped",
  },
  {
    id: "proj-03",
    name: "A normal website of hostel",
    tagline: "A business profile of hostel",
    description:
      "A self-hosted notes app for developers — write in markdown, search across everything instantly, organize with nested tags.",
    stack: ["HTML", "CSS", "JavaScript", "PHP"],
    github: "https://github.com/SujanKhadkathoki07/A-hostel-website",
    live: "https://a-hostel-website.vercel.app/",
    status: "in-progress",
  },
  {
    id: "proj-04",
    name: "Resturant menu",
    tagline: "A clone of resturant menu using React.js",
    description:
      "A real world react app for show resturant menus(front-end only)",
    stack: ["React"],
    github: "https://github.com/SujanKhadkathoki07/Resturant-Menu",
    live: "",
    status: "shipped",
  },

  {
    id: "proj-05",
    name: "Lift simulator",
    tagline: "A simulator that shows how lift works and run",
    description:
      "Simulation of how lift works in real world.",
    stack: ["HTML","CSS","JavaScript"],
    github: "https://github.com/SujanKhadkathoki07/Lift-Simulator",
    live: "https://lift-simulator-tau.vercel.app/",
    status: "shipped",
  },

  {
    id: "proj-06",
    name: "TODO app using React",
    tagline: " todo app",
    description:
      "A todo app where we can add notes,dates and remainder ",
    stack: ["HTML","CSS","JavaScript","React"],
    github: "https://github.com/SujanKhadkathoki07",
    live: "",
    status: "shipped",
  },


  {
    id: "proj-07",
    name: "Weather App",
    tagline: "A real world weather app",
    description:
      "Shows weather condition in real time.",
    stack: ["HTML","CSS","JavaScript","React"],
    github: "https://github.com/SujanKhadkathoki07/",
    live: "",
    status: "shipped",
  },
];

export const experience = [
  {
    role: "Microprocessor Teacher ",
    company: "Next Skill Academy",
    period: "2024",
    points: [
      "Teaching microprocessor for backlog student.",
      
      
    ],
  },

  {
    role: "Self-Directed React Projects",
    company: "Independent",
    period: "",
    points: [
      "A portfolio website",
      "A todo react app",
      "A weather app using react ",
    ],
  },
];
