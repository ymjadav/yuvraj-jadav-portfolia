// ─────────────────────────────────────────────────────────────
// portfolio.js — All portfolio content in one place.
// Edit this file to update your portfolio without touching components.
// ─────────────────────────────────────────────────────────────

export const meta = {
  name: "Yuvraj Jadav",
  initials: "YJ",
  role: "Full-Stack Developer",
  // Tagline options — pick one or rotate them:
  taglines: [
    "I build things that work.",
    "Full-Stack Developer & Problem Solver",
    "Code. Ship. Iterate.",
  ],
  // The typing effect in the hero cycles through these:
  typingRoles: [
    "JavaScript Developer",
    "Full-Stack Engineer",
    "React & Node.js Builder",
    "IoT Tinkerer",
    "Problem Solver",
  ],
  location: "Ahmedabad, Gujarat, India",
  // Replace with your actual resume PDF path in /public:
  resumeUrl: "/yuvraj-jadav-resume.pdf",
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
  narrative: `Ambitious JavaScript developer pursuing a B.E. in Computer Engineering at Sal College of Engineering (2024–2027), with a completed Diploma in Computer Engineering from R. C. Technical Institute (2020–2023). I build full-stack web apps, IoT projects, and ML models - driven by the belief that the best way to learn is to ship. Strong problem-solver, competitive volleyball player, and hackathon participant who thrives in fast-paced, collaborative environments.`,
  stats: [
    { label: "Years Coding", value: "5+" },
    { label: "Projects Shipped", value: "10+" },
    { label: "Hackathons", value: "2" },
    { label: "Internships", value: "2" },
  ],
};

export const skills = [
  {
    category: "Languages",
    items: [
      { name: "JavaScript", level: 90 },
      { name: "Python", level: 75 },
      { name: "C", level: 65 },
      { name: "C++", level: 60 },
    ],
  },
  {
    category: "Frontend",
    items: [
      { name: "React.js", level: 85 },
      { name: "HTML", level: 95 },
      { name: "CSS", level: 90 },
    ],
  },
  {
    category: "Backend & Data",
    items: [
      { name: "Node.js", level: 80 },
      { name: "Django", level: 65 },
      { name: "MySQL", level: 70 },
      { name: "Supabase", level: 70 },
      { name: "SQLite", level: 65 },
    ],
  },
  {
    category: "Tools",
    items: [
      { name: "Git", level: 85 },
      { name: "GitHub", level: 90 },
    ],
  },
];

export const experience = [
  {
    role: "Software Development Intern",
    company: "Enterprise Minds",
    location: "Pune, Maharashtra",
    period: "Aug 2023 – Jun 2024",
    description: [
      "Worked as part of a team to develop web applications using JavaScript.",
      "Gained practical experience in software development and web technologies.",
    ],
    tech: ["JavaScript", "Web Technologies"],
  },
  {
    role: "Web Development Intern",
    company: "Nirlom Private Limited",
    location: "Ahmedabad, Gujarat",
    period: "Apr 2023 – Jun 2023",
    description: [
      "Built web applications using JavaScript, Python and Django.",
      "Worked on basic backend tasks and handled application data.",
    ],
    tech: ["JavaScript", "Python", "Django"],
  },
];

export const education = [
  {
    degree: "B.E. in Computer Engineering",
    institution: "Sal College of Engineering",
    period: "Jul 2024 – Jun 2027",
  },
  {
    degree: "Diploma in Computer Engineering",
    institution: "R. C. Technical Institute",
    period: "Jun 2020 – Jul 2023",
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
      "E-commerce web app built with JavaScript, Python, Django, SQLite; implemented authentication, session handling, and backend logic for managing products and user data.",
    tech: ["JavaScript", "Python", "Django", "SQLite"],
    github: "https://github.com/ymjadav/Project-Agri-Shop",
    live: null,
    featured: true,
  },
  {
    title: "ReWear — Clothing Exchange Platform",
    description:
      "Web platform using JavaScript + Supabase as backend; authentication, product management, real-time user interactions.",
    tech: ["JavaScript", "Supabase", "Real-time"],
    github: null,
    live: null,
    featured: true,
  },
  {
    title: "Predicting Fuel Consumption",
    description:
      "ML model using Python, Pandas, NumPy, Scikit-learn; regression techniques for consumption prediction and accuracy evaluation.",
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
