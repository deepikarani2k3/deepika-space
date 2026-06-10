export type NavItem = {
  label: string;
  href: string;
};

export type SkillGroup = {
  title: string;
  description: string;
  items: Array<{
    name: string;
    level: number;
  }>;
};

export type Project = {
  title: string;
  description: string;
  category: "Product" | "AI" | "Infrastructure" | "Design";
  stack: string[];
  liveUrl: string;
  githubUrl: string;
  spotlight: string;
};

export type TimelineItem = {
  year: string;
  title: string;
  subtitle: string;
  description: string;
};

export type CodingProfile = {
  platform: string;
  handle: string;
  url: string;
  summary: string;
  highlights: string[];
};

export const siteConfig = {
  name: "Deepika Rani",
  role: "Software Development Engineer",
  tagline: "Building scalable full-stack applications with strong backend systems, real-time architecture, and modern product experiences.",
  location: "Bengaluru, India",
  email: "deepikarani1812@gmail.com",
  phone: "+91 6205695787",
  shortBio:
    "I am a software developer with experience in backend-heavy full-stack systems, real-time services, and scalable API design. I enjoy building reliable products using Node.js, NestJS, React, and MongoDB.",
  resumeUrl: "/DeepikaResume.pdf",
  socialLinks: {
    github: "https://github.com/deepikarani2k3",
    linkedin: "https://www.linkedin.com/in/deepika-rani-864224308/",
    x: "https://x.com/deepikarani2k3"
  }
} as const;

export const navigation: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Coding", href: "#coding" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" }
];

export const heroHighlights = [
  "Full-stack systems with React, Node.js, and MongoDB",
  "Real-time backend development with WebSockets",
  "Scalable APIs and production-focused engineering"
];

export const aboutTimeline: TimelineItem[] = [
  {
    year: "2021",
    title: "Started B.Tech in Bengaluru",
    subtitle: "Built a strong base through academics, projects, and hackathons",
    description:
      "Pursued B.Tech in Bengaluru while independently building strong software development skills through projects, hackathons, internships, and hands-on learning."
  },
  {
    year: "2024",
    title: "Gained production internship experience",
    subtitle: "Worked on backend systems and VM workflows",
    description:
      "At CloudGrep, contributed to full-stack and backend features, built REST APIs for VM lifecycle management, and worked on WebSocket-driven real-time updates within a microservice architecture."
  },
  {
    year: "2025 - 2026",
    title: "Built strong full-stack projects and advanced backend systems",
    subtitle: "From real-time apps to matchmaking infrastructure",
    description:
      "Developed projects like QuickChat and a Food Delivery App, then moved into building scalable NestJS and Node.js backend systems for matchmaking, ranking, authentication, and GCP deployment."
  }
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    description: "Modern interfaces focused on responsiveness, usability, and clean product experiences.",
    items: [
      { name: "React.js", level: 90 },
      { name: "Java", level: 82 },
      { name: "HTML", level: 94 },
      { name: "CSS", level: 90 },
      { name: "JavaScript", level: 92 }
    ]
  },
  {
    title: "Backend",
    description: "Backend systems designed around scalability, maintainability, and performance.",
    items: [
      { name: "Node.js", level: 92 },
      { name: "NestJS", level: 86 },
      { name: "Express.js", level: 90 },
      { name: "REST APIs", level: 92 },
      { name: "Spring Boot", level: 72 }
    ]
  },
  {
    title: "Tools",
    description: "Practical tools and foundations used across shipping, debugging, and system understanding.",
    items: [
      { name: "Git", level: 88 },
      { name: "Docker", level: 78 },
      { name: "GCP", level: 74 },
      { name: "System Design", level: 76 },
      { name: "Computer Networks", level: 80 }
    ]
  },
  {
    title: "AI",
    description: "Applied AI familiarity with a focus on developer workflows and practical integration patterns.",
    items: [
      { name: "OpenAI", level: 80 },
      { name: "Prompt Engineering", level: 82 },
      { name: "Multi-turn Context Handling", level: 76 },
      { name: "Cursor", level: 84 },
      { name: "GenAI Workflows", level: 74 }
    ]
  }
];

export const projects: Project[] = [
  {
    title: "QuickChat",
    description:
      "A real-time messaging platform with instant delivery, multimedia sharing, secure JWT authentication, and scalable backend services.",
    category: "Product",
    stack: ["Node.js", "Express", "MongoDB", "Socket.io", "JWT", "Cloudinary"],
    liveUrl: "https://github.com/deepikarani2k3/QuickChat",
    githubUrl: "https://github.com/deepikarani2k3/QuickChat",
    spotlight: "Built live messaging, secure auth flows, and reliable media upload pipelines in a real-time application."
  },
  {
    title: "Food Delivery App",
    description:
      "A full MERN food delivery system with secure authentication, structured order flows, admin features, and Stripe payment integration.",
    category: "Product",
    stack: ["MongoDB", "Express", "React", "Node.js", "Stripe", "JWT"],
    liveUrl: "https://github.com/deepikarani2k3/Food-Delivery-App",
    githubUrl: "https://github.com/deepikarani2k3/Food-Delivery-App",
    spotlight: "Designed backend workflows for ordering, admin management, payments, and robust system state handling."
  },
  {
    title: "VM Lifecycle Services",
    description:
      "Backend services created during internship work to support VM provisioning, deployment, and state management workflows.",
    category: "Infrastructure",
    stack: ["Node.js", "React.js", "MongoDB", "REST APIs", "WebSockets", "Microservices"],
    liveUrl: "https://www.linkedin.com/in/deepika-rani-864224308/",
    githubUrl: "https://github.com/deepikarani2k3",
    spotlight: "Improved VM lifecycle coordination with API efficiency, backend performance, and real-time service communication."
  },
  {
    title: "Matchmaking Engine",
    description:
      "A scalable backend system for compatibility scoring, ranking, filtering, and personalized match generation.",
    category: "AI",
    stack: ["Node.js", "NestJS", "MongoDB", "GCP", "JWT"],
    liveUrl: "https://www.linkedin.com/in/deepika-rani-864224308/",
    githubUrl: "https://github.com/deepikarani2k3",
    spotlight: "Built low-latency ranking pipelines and production backend services with optimized MongoDB models."
  }
];

export const codingProfiles: CodingProfile[] = [
  {
    platform: "GitHub",
    handle: "@deepikarani2k3",
    url: "https://github.com/deepikarani2k3",
    summary:
      "A growing code portfolio focused on backend systems, MERN applications, and real-time product development.",
    highlights: [
      "QuickChat real-time messaging system",
      "Food Delivery App with payments and role-based workflows",
      "Backend-heavy project work across Node.js, Express, NestJS, and MongoDB"
    ]
  },
  {
    platform: "LeetCode",
    handle: "deepika2k3",
    url: "https://leetcode.com/u/deepika2k3/",
    summary:
      "A coding practice profile focused on strengthening data structures, algorithms, and interview-style problem solving.",
    highlights: [
      "Consistent problem-solving practice",
      "Improving DSA fluency and coding speed",
      "Supporting stronger placement and interview preparation"
    ]
  }
];

export const experienceTimeline: TimelineItem[] = [
  {
    year: "Apr 2026 - Present",
    title: "Software Development Engineer",
    subtitle: "Pulse",
    description:
      "Building product and platform features as an SDE, with a focus on reliable backend systems, scalable APIs, and polished user experiences."
  },
  {
    year: "Jan 2026 - Apr 2026",
    title: "Software Engineer Intern",
    subtitle: "My Type",
    description:
      "Architected a scalable matchmaking engine with Node.js and NestJS, implemented weighted compatibility scoring, optimized MongoDB queries and indexing, and deployed backend services on GCP with JWT-based authentication."
  },
  {
    year: "May 2024 - Oct 2024",
    title: "Software Developer Intern",
    subtitle: "CloudGrep",
    description:
      "Developed production-grade full-stack features using React.js, Node.js, and MongoDB, designed RESTful services for VM lifecycle management, and built WebSocket-based real-time communication in a microservice architecture."
  },
  {
    year: "2021 - 2025",
    title: "B.Tech in Agricultural Engineering",
    subtitle: "University of Agricultural Sciences, Bangalore",
    description:
      "Graduated with 79.3%, while simultaneously building practical experience in software development, backend engineering, databases, and full-stack application development."
  }
];

export const terminalCommands = [
  {
    command: "whoami",
    output: "A software developer with experience in backend-heavy systems, scalable APIs, and real-time application development."
  },
  {
    command: "cat strengths.txt",
    output: "backend-development\nreal-time-systems\nrest-api-design\nmongodb-optimization\nfull-stack-project-building"
  },
  {
    command: "open currently-building.md",
    output: "Scalable backend services, full-stack product features, and modern applications that combine performance, reliability, and clean user experience."
  }
];

export const chatbotContext = `
Name: ${siteConfig.name}
Role: ${siteConfig.role}
Location: ${siteConfig.location}
Bio: ${siteConfig.shortBio}

Highlights:
${heroHighlights.map((item) => `- ${item}`).join("\n")}

Projects:
${projects
  .map(
    (project) =>
      `- ${project.title}: ${project.description} Stack: ${project.stack.join(", ")} Spotlight: ${project.spotlight}`
  )
  .join("\n")}

Experience:
${experienceTimeline
  .map((item) => `- ${item.year}: ${item.title} at ${item.subtitle}. ${item.description}`)
  .join("\n")}

Skills:
${skillGroups
  .map((group) => `- ${group.title}: ${group.items.map((item) => item.name).join(", ")}`)
  .join("\n")}
`.trim();
