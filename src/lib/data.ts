import type { Project, Skill, Experience, Service } from "@/types";

export const PROJECTS: Project[] = [
  {
    id: "1",
    title: "Volunteer Driver Portal",
    description: "A full-stack workforce management platform for volunteer drivers featuring real-time scheduling, availability tracking, and dispatch coordination.",
    longDescription: "Built with Next.js, TypeScript, Node.js, and PostgreSQL. Includes real-time WebSocket dispatch, automated trip allocation algorithms, and an admin dashboard for workforce oversight.",
    tags: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Socket.IO"],
    category: "fullstack",
    image: "/projects/volunteer-driver.png",
    liveUrl: "https://qryde.com",
    githubUrl: "https://github.com/RitikHooda",
    featured: true,
  },
  {
    id: "2",
    title: "Real-Time Dispatch System",
    description: "High-throughput ride dispatch backend with intelligent driver-trip matching, geolocation services, and sub-second assignment latency.",
    longDescription: "NestJS microservice architecture with Socket.IO for real-time events, Oracle DB for trip data, and a custom allocation engine that reduced unassigned trips by 35%.",
    tags: ["NestJS", "Socket.IO", "Oracle DB", "TypeScript", "Node.js"],
    category: "fullstack",
    image: "/projects/dispatch.png",
    liveUrl: "https://qryde.com",
    githubUrl: "https://github.com/RitikHooda",
    featured: true,
  },
  {
    id: "3",
    title: "SecureIt Security Suite",
    description: "A cybersecurity platform offering network vulnerability scanning, threat intelligence dashboards, and automated security report generation.",
    longDescription: "Full-stack security application with React frontend, Node.js/Express backend, and integration with industry scanning APIs. Features real-time alerting and exportable audit reports.",
    tags: ["React", "Node.js", "Express.js", "MongoDB", "TypeScript"],
    category: "fullstack",
    image: "/projects/secureit.png",
    liveUrl: "https://github.com/RitikHooda",
    githubUrl: "https://github.com/RitikHooda",
    featured: true,
  },
  {
    id: "4",
    title: "Driver Trip Allocation Engine",
    description: "Intelligent backend service for automatic trip-to-driver assignment using proximity, availability, and preference scoring algorithms.",
    tags: ["Node.js", "TypeScript", "PostgreSQL", "REST APIs", "Algorithms"],
    category: "fullstack",
    image: "/projects/allocation.png",
    liveUrl: "https://qryde.com",
    githubUrl: "https://github.com/RitikHooda",
    featured: false,
  },
  {
    id: "5",
    title: "Portfolio Website",
    description: "This portfolio — a performant Next.js 16 site with Framer Motion animations, Lenis smooth-scroll, and Tailwind CSS v4.",
    tags: ["Next.js", "TypeScript", "Framer Motion", "Tailwind CSS", "Lenis"],
    category: "frontend",
    image: "/projects/portfolio.png",
    liveUrl: "#",
    githubUrl: "https://github.com/RitikHooda",
    featured: false,
  },
];

export const SKILLS: Skill[] = [
  // Frontend
  { name: "React", level: 92, category: "frontend" },
  { name: "Next.js", level: 90, category: "frontend" },
  { name: "TypeScript", level: 88, category: "frontend" },
  { name: "Tailwind CSS", level: 90, category: "frontend" },
  { name: "Framer Motion / GSAP", level: 80, category: "frontend" },
  { name: "JavaScript (ES2024)", level: 93, category: "frontend" },
  // Backend
  { name: "Node.js", level: 88, category: "backend" },
  { name: "NestJS", level: 78, category: "backend" },
  { name: "Express.js", level: 85, category: "backend" },
  { name: "PostgreSQL", level: 80, category: "backend" },
  { name: "MongoDB", level: 75, category: "backend" },
  { name: "Oracle DB", level: 68, category: "backend" },
  { name: "Socket.IO", level: 78, category: "backend" },
  { name: "REST APIs", level: 90, category: "backend" },
  // Tools
  { name: "Git / GitHub", level: 92, category: "tools" },
  { name: "Docker", level: 68, category: "tools" },
  { name: "Vercel / CI-CD", level: 85, category: "tools" },
  { name: "Figma", level: 76, category: "tools" },
];

export const EXPERIENCES: Experience[] = [
  {
    id: "1",
    role: "Full Stack Developer",
    company: "QRyde",
    period: "2024 – Present",
    description: [
      "Built a Workforce Management platform for scheduling and real-time availability tracking of volunteer drivers, reducing dispatch errors by 30%.",
      "Developed a Real-Time Dispatch System using Socket.IO and NestJS that assigns trips to drivers in under 500 ms.",
      "Engineered a Driver Trip Allocation Backend with proximity and preference scoring, increasing trip fulfillment rate by 35%.",
      "Collaborated with cross-functional teams to define data models in Oracle DB and RESTful API contracts consumed by mobile apps.",
    ],
    skills: ["Next.js", "TypeScript", "NestJS", "Node.js", "Socket.IO", "Oracle DB", "PostgreSQL"],
    type: "work",
  },
  {
    id: "2",
    role: "Freelance Developer",
    company: "Self-Employed",
    period: "2022 – 2024",
    description: [
      "Designed and shipped 10+ client projects spanning SaaS dashboards, e-commerce storefronts, and marketing sites.",
      "Improved average Lighthouse performance scores from ~50 to 90+ across all delivered projects.",
      "Built reusable React component libraries and design systems that reduced per-project development time by 30%.",
      "Integrated third-party services including Stripe payments, Firebase auth, and SendGrid email.",
    ],
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js", "MongoDB"],
    type: "freelance",
  },
  {
    id: "3",
    role: "B.Tech — Computer Science",
    company: "Delhi Technological University (DTU)",
    period: "2020 – 2024",
    description: [
      "Graduated with a CGPA of 8.78/10.",
      "Studied Computer Science with focus on Software Engineering, Algorithms, and Distributed Systems.",
      "Completed projects in data structures, DBMS, operating systems, and computer networks.",
      "Active participant in coding competitions and technical events.",
    ],
    skills: ["Algorithms", "Data Structures", "DBMS", "OS", "Computer Networks"],
    type: "education",
  },
];

export const SERVICES: Service[] = [
  {
    title: "Full-Stack Development",
    description: "End-to-end web applications built with Next.js, Node.js/NestJS, and PostgreSQL — from database schema to pixel-perfect UI.",
    icon: "Layers",
    features: ["Next.js / React", "NestJS / Express", "PostgreSQL / MongoDB", "REST & WebSocket APIs"],
  },
  {
    title: "Frontend Engineering",
    description: "Fast, accessible, and beautiful interfaces with TypeScript, Tailwind CSS, and buttery smooth animations.",
    icon: "Code2",
    features: ["React / Next.js", "TypeScript", "GSAP / Framer Motion", "Responsive Design"],
  },
  {
    title: "Backend & APIs",
    description: "Scalable server-side systems with real-time capabilities, optimized queries, and production-ready architecture.",
    icon: "Server",
    features: ["NestJS / Node.js", "Socket.IO (Real-Time)", "Oracle / PostgreSQL", "API Design & Auth"],
  },
  {
    title: "Performance Audit",
    description: "Core Web Vitals deep-dives with actionable plans to hit 90+ Lighthouse scores and ship faster, leaner bundles.",
    icon: "Gauge",
    features: ["Core Web Vitals", "Bundle Analysis", "Image Optimization", "SEO Improvements"],
  },
];
