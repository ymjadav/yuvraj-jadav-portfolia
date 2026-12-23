// ─────────────────────────────────────────────────────────────
// portfolio.js — All portfolio content in one place.
// Edit this file to update your portfolio without touching components.
// ─────────────────────────────────────────────────────────────

export const meta = {
  name: "Yuvraj Jadav",
  initials: "YJ",
  role: "Computer Engineering Student",
  // Tagline options — pick one or rotate them:
  taglines: [
    "Software, machine learning, and IoT.",
    "Build, test, and keep learning.",
    "Computer Engineering student, graduating 2027.",
  ],
  // The typing effect in the hero cycles through these:
  typingRoles: [
    "Software Development",
    "Machine Learning Projects",
    "IoT Projects",
    "Web Applications",
  ],
  location: "Ahmedabad, Gujarat, India",
  // Replace with your actual resume PDF path in /public:
  resumeUrl: "/yuvraj_jadav_resume.pdf",
  // Replace with your actual profile photo in /public:
  profilePhoto: "/profile.jpg",
};

export const contact = {
  email: "yj@mojaave.com",
  phone: "+91-9714767192",
  linkedin: "https://www.linkedin.com/in/ymjadav",
  github: "https://github.com/ymjadav",
  location: "Ahmedabad, Gujarat, India",
};

export const about = {
  narrative: `I’ve completed two software internships and lead three academic projects. I also delivered three paid apps for clients: two e-commerce apps and one for a brass-industry business, all built with JavaScript, React, and Supabase. I used GitHub Copilot, Claude, and GPT to help build, test, and improve the client apps. My other projects include machine learning and IoT. Outside tech, I enjoy volleyball, video games, and bike rides.`,
  stats: [
    { label: "Internships", value: "2" },
    { label: "Projects Shipped", value: "3" },
    { label: "Hackathons", value: "2" },
    { label: "Graduation", value: "2027" },
  ],
};

export const skills = [
  {
    category: "Languages",
    items: ["JavaScript", "Python", "C", "C++"],
  },
  {
    category: "Frontend",
    items: ["React.js", "HTML", "CSS"],
  },
  {
    category: "Backend & Data",
    items: ["Node.js", "Django", "MySQL", "Supabase", "SQLite"],
  },
  {
    category: "Developer Tools & AI",
    items: [
      "Git",
      "GitHub",
      "GitHub Copilot",
      "AI-assisted Development",
      "OpenAI GPT Models",
      "Claude Sonnet",
    ],
  },
];

export const experience = [
  {
    role: "Freelance Developer",
    company: "Independent Client Projects",
    location: "Ahmedabad, Gujarat, India",
    period: "Project-based",
    description: [
      "Delivered three paid applications for clients: two e-commerce solutions and one application for the brass industry.",
      "Used AI-powered development tools to support implementation and debugging, with hands-on review and testing.",
    ],
    tech: ["JavaScript", "React", "Supabase", "AI-assisted Development"],
  },
  {
    role: "Software Development Intern",
    company: "Enterprise Minds",
    location: "Pune, Maharashtra",
    period: "Aug 2023 - Jun 2024",
    description: [
      "Contributed to team development of web applications using JavaScript.",
    ],
    tech: ["JavaScript", "Web Technologies"],
  },
  {
    role: "Web Development Intern",
    company: "Nirlom Private Limited",
    location: "Ahmedabad, Gujarat",
    period: "Apr 2023 - Jun 2023",
    description: [
      "Built web applications using JavaScript, Python, and Django.",
      "Handled backend tasks and application data.",
    ],
    tech: ["JavaScript", "Python", "Django"],
  },
];

export const education = [
  {
    degree: "B.E. in Computer Engineering",
    institution: "Sal College of Engineering",
    period: "Jul 2024 - Jun 2027",
  },
  {
    degree: "Diploma in Computer Engineering",
    institution: "R. C. Technical Institute",
    period: "Jun 2020 - Jul 2023",
  },
];

export const projects = [
  {
    title: "Women Safety Device",
    description:
      "IoT-based device sending emergency alerts with real-time location tracking; integrated hardware components and communication modules for an instant alert system.",
    tech: ["IoT", "Hardware", "Communication Modules"],
    github: null,
    live: null,
    featured: true,
  },
  {
    title: "Agri-Shop",
    description:
      "Built an e-commerce web app with JavaScript, Python, Django, and SQLite, including authentication, session management, and product and user data workflows.",
    tech: ["JavaScript", "Python", "Django", "SQLite"],
    github: "https://github.com/ymjadav/Project-Agri-Shop",
    live: null,
    featured: true,
  },
  {
    title: "ReWear — Clothing Exchange Platform",
    description:
      "Built a clothing-exchange platform with JavaScript and Supabase, including authentication, product management, and real-time interactions.",
    tech: ["JavaScript", "Supabase", "Real-time"],
    github: null,
    live: null,
    featured: true,
  },
  {
    title: "Predicting Fuel Consumption",
    description:
      "Built and evaluated a regression model to predict fuel consumption using Python, Pandas, NumPy, and scikit-learn.",
    tech: ["Python", "Pandas", "NumPy", "Scikit-learn", "ML"],
    github: null,
    live: null,
    featured: true,
  },
  {
    title: "Desktop Assistant",
    description:
      "Python desktop assistant using SpeechRecognition, integrated with the ChatGPT API for intelligent conversational responses.",
    tech: ["Python", "SpeechRecognition", "ChatGPT API"],
    github: "https://github.com/ymjadav/Project-Jarvish-Ai",
    live: null,
    featured: false,
  },
  {
    title: "Mini Games",
    description:
      "Rock-Paper-Scissors and Tic-Tac-Toe built in JavaScript with full game logic.",
    tech: ["JavaScript", "Game Logic"],
    github: "https://github.com/ymjadav/Tic-Tac-Toe-Game",
    live: null,
    featured: false,
  },
  {
    title: "Currency Converter & Password Generator",
    description:
      "Small JS utility projects focused on input handling and dynamic output.",
    tech: ["JavaScript"],
    github: "https://github.com/ymjadav/Currency-Converter",
    live: null,
    featured: false,
  },
  {
    title: "Toyswala",
    description: "Web project — View on GitHub for details.",
    tech: ["Web"],
    github: "https://github.com/ymjadav/toyswala",
    live: null,
    featured: false,
  },
  {
    title: "MERN Project",
    description:
      "Full-stack project built with MongoDB, Express, React, and Node.js.",
    tech: ["MongoDB", "Express", "React", "Node.js"],
    github: "https://github.com/ymjadav/MernProject",
    live: null,
    featured: false,
  },
];

export const awards = [
  { title: "National Level Volleyball Player", type: "award" },
  { title: "University Volleyball Tournament Winner", type: "award" },
];

export const certifications = [
  { title: "Programming in C", issuer: "Agile Infoways" },
  { title: "Python Programming and Frameworks", issuer: "Agile Infoways" },
  {
    title: "Robo-Soccer Workshop",
    issuer: "Cyborgs Robotics Club, SAL College of Engineering",
  },
  {
    title: "Green Skills and AI/ML Training Program",
    issuer: "Edunet Foundation (Skills4Future Program)",
  },
  { title: "Odoo India Hackathon 2025", issuer: "Odoo" },
  { title: "Adani Hack Innovate Hackathon 2026", issuer: "Adani" },
  {
    title: "JavaScript",
    issuer: "freeCodeCamp.org",
  },
  {
    title: "Responsive Web Design",
    issuer: "freeCodeCamp.org",
  },
  {
    title: "Frontend Development Libraries",
    issuer: "freeCodeCamp.org",
  },
];

export const leadership = [
  {
    role: "Coordinator",
    event:
      "19th ISTE Gujarat State Annual Students Convention, Prarambh TechFest 2025",
  },
  {
    role: "Coordinator",
    event: "Programming Relay, Syntaxium Cyber Club, Sal Education",
  },
  {
    role: "Attendee",
    event: "IndiaFOSS 2025 (Bengaluru)",
  },
  {
    role: "Attendee",
    event: "Odoo Community Days 2025 (Gandhinagar)",
  },
  {
    role: "Project Team Lead",
    event: "Led 3 academic projects across 4 semesters",
  },
];

export const languages = ["English", "Gujarati", "Hindi"];

export const hobbies = [
  "Volleyball",
  "Video Games",
  "Bike Riding",
  "Writing",
  "Error-Solving",
];

// All unique tech tags for the project filter
export const allTechTags = [...new Set(projects.flatMap((p) => p.tech))].sort();

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Credentials", href: "#credentials" },
  { label: "Leadership", href: "#leadership" },
  { label: "Contact", href: "#contact" },
];
