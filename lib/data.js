import { FiDownload, FiExternalLink } from "react-icons/fi";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaGithub, FaGitlab, FaLinkedin, FaHtml5, FaCss3, FaJs, FaReact, FaFigma, FaNodeJs, FaGitAlt, FaSass } from "react-icons/fa";
import { SiTailwindcss, SiNextdotjs, SiTypescript, SiReactrouter, SiFramer, SiMui, SiRemix, SiReactquery, SiRedux, SiShadcnui, SiExpress, SiDotnet, SiFirebase, SiAdobexd } from "react-icons/si";
import { MdOutlineDesignServices, MdOutlineGroups } from "react-icons/md";
import React from "react";

export const projects = [
  {
    num: "01",
    title: "Royal Nano Website & ERP Dashboard",
    featured: true,
    des: "Designed and built the full Royal Nano Ceramic website plus an internal ERP dashboard. Automated the inventory tracking system with real-time sales logging, cutting data-entry errors by 35% and reducing manual operations workload by 40%.",
    metrics: [
      { value: "35%", label: "Fewer data-entry errors" },
      { value: "40%", label: "Less manual ops workload" },
    ],
    stack: [{ name: "React" }, { name: "Next.js" }, { name: "Tailwind CSS" }, { name: "Framer Motion" }, { name: "Responsive Design" }],
    image: "/assets/work/royal-nano.png",
    live: "https://royalnanoceramic.com/home",
    github: null,
  },
  {
    num: "02",
    title: "Genesis AI Marketplace",
    des: "Engineered React components for an AI-driven B2B marketplace — validation pipelines, data-mapping layers, and cross-workflow search connecting providers and clients. Built real-time WebSocket integrations powering live prompt streaming, automated RFP generation, and AI-driven supplier matching. Cut initial bundle size by 40% and improved LCP by 35%.",
    stack: [{ name: "React" }, { name: "TypeScript" }, { name: "Tailwind CSS" }, { name: "React Router" }, { name: "WebSockets" }],
    image: "/assets/work/genesis.png",
    live: "https://genesisaimarketplace.ai/",
    github: null,
  },
  {
    num: "03",
    title: "Red Robot",
    des: "Developed UI screens and functionality for a custom software platform inside a Linux-based monorepo, contributing to front-end feature development across the company website.",
    stack: [{ name: "React" }, { name: "Next.js" }, { name: "Tailwind CSS" }],
    image: "/assets/work/redrobot.png",
    live: "https://redrobot.dev/",
    github: null,
  },
  {
    num: "04",
    title: "Tripstick",
    des: "Travel planning platform built to simplify trip organization and discovery. Built an intuitive interface for exploring destinations, managing itineraries, and connecting travelers with seamless booking experiences.",
    stack: [{ name: "React" }, { name: "Node.js" }, { name: "Tailwind CSS" }],
    image: "/assets/work/tripstick.png",
    live: "https://www.tripstick.com/",
    github: null,
  },
];

export const services = [
  { num: "01", title: "React & Next.js Development", des: "Building fast, scalable web apps with clean component architecture, server-side rendering, and modular UI design systems." },
  { num: "02", title: "Responsive UI Design", des: "Pixel-perfect interfaces that look and feel great on every screen size, from mobile to widescreen." },
  { num: "03", title: "Real-Time Data & Dashboards", des: "Streaming UIs over WebSockets and SignalR with live charts, IoT sensor feeds, and ERP data visualizations." },
  { num: "04", title: "Performance Optimization", des: "Auditing and fixing slow load times, large bundles, and render bottlenecks — proven 40% bundle-size cuts and 35% LCP gains." },
  { num: "05", title: "TypeScript & Clean Code", des: "Writing maintainable, type-safe code that future-you (or your team) will actually appreciate." },
  { num: "06", title: "State Management", des: "Setting up Redux Toolkit, React Query, or Context API correctly so your app's data flows without headaches." },
];

export const experience = [
  {
    company: "Genesis AI",
    position: "Front-End Developer",
    duration: "10/2025 – Present",
    location: "Cairo, Egypt",
    featured: true,
    des: "Engineered React components for an AI-driven B2B marketplace — validation pipelines, data-mapping layers, and cross-workflow search connecting providers and clients. Built real-time WebSocket integrations powering live prompt streaming, automated RFP generation, and AI-driven supplier matching. Cut initial bundle size by 40% and improved LCP by 35%.",
  },
  {
    company: "SpaceEcho",
    position: "Front-End Developer",
    duration: "01/2025 – 08/2025",
    location: "Remote, Egypt",
    featured: true,
    des: "Built and optimized real-time IoT dashboards and ERP interfaces, integrating live database feeds for monitoring and analytics. Developed interactive charts and data visualizations used daily by operations teams to track 20+ IoT sensors in real time.",
  },
  {
    company: "Elnady Engineering",
    position: "Front-End Engineer",
    duration: "02/2025 – 04/2025",
    location: "Cairo, Egypt",
    des: "Rebuilt SidLab's main website using React and Tailwind CSS, improving page load times by 30% and enhancing UI responsiveness across desktop and mobile platforms.",
  },
  {
    company: "Red Robot",
    position: "Front-End Engineer",
    duration: "03/2024 – 05/2024",
    location: "Remote, US",
    des: "Developed UI screens and functionality for a custom software platform inside a Linux-based monorepo, contributing to front-end feature development.",
  },
  {
    company: "Blackrock Technologies",
    position: "Front-End Developer",
    duration: "01/2023 – 12/2024",
    location: "Remote, UAE",
    des: "Built and integrated 50+ responsive UI components in React.js and Material-UI from Figma designs. Partnered with design and backend teams to standardise a shared component library, cutting UI bug reports and shortening release cycles.",
  },
  {
    company: "Instar Group",
    position: "React.js Intern",
    duration: "06/2023 – 08/2023",
    location: "Tunisia",
    des: "React.js internship contributing to front-end feature development.",
  },
];

export const skills = {
  frontend: [
    { icon: <FaJs />, name: "JavaScript (ES6+)" },
    { icon: <SiTypescript />, name: "TypeScript" },
    { icon: <FaReact />, name: "React" },
    { icon: <SiNextdotjs />, name: "Next.js" },
    { icon: <SiRemix />, name: "Remix" },
    { icon: <SiReactquery />, name: "React Query" },
    { icon: <SiRedux />, name: "Redux Toolkit" },
    { icon: <SiTailwindcss />, name: "Tailwind CSS" },
    { icon: <SiShadcnui />, name: "shadcn/ui" },
    { icon: <FaHtml5 />, name: "HTML5" },
    { icon: <FaCss3 />, name: "CSS3" },
    { icon: <FaSass />, name: "SASS" },
    { icon: <SiMui />, name: "Material-UI" },
    { icon: <SiReactrouter />, name: "React Router" },
    { icon: <SiFramer />, name: "Framer Motion" },
  ],
  backend: [
    { icon: <FaNodeJs />, name: "Node.js" },
    { icon: <SiExpress />, name: "Express.js" },
    { icon: <FaNodeJs />, name: "REST APIs" },
    { icon: <SiDotnet />, name: ".NET Integration" },
    { icon: <SiFirebase />, name: "Firebase" },
  ],
  design: [
    { icon: <FaFigma />, name: "Figma" },
    { icon: <SiAdobexd />, name: "Adobe XD" },
  ],
  workflow: [
    { icon: <FaGitAlt />, name: "Git" },
    { icon: <FaGithub />, name: "GitHub" },
    { icon: <FaGitlab />, name: "GitLab" },
    { icon: <MdOutlineGroups />, name: "Agile Methodologies" },
  ],
};

export const speaking = [
  {
    role: "Speaker",
    event: "Google I/O Extended MENA",
    year: "08/2024",
    topic: "Frontend Web Development — featured speaker at the regional Google I/O Extended event.",
  },
  {
    role: "Speaker",
    event: "DevFest 2023",
    year: "2023",
    topic: "Web Development Best Practices — session attended by 200+ developers.",
  },
  {
    role: "Volunteer Mentor",
    event: "Cairo AI Meetup",
    year: "2023",
    topic: "Mentored aspiring developers on React fundamentals and modern front-end workflows.",
  },
  {
    role: "Team Leader",
    event: "Incoming Global Talent — AESEG Egypt",
    year: "2021 – 2022",
    topic: "Led a community team for an international student-exchange and leadership program.",
  },
];

export const education = [
  {
    institution: "Information Technology Institute (ITI) — Cairo University Branch",
    degree: "Front-End and Cross Platform Mobile Development",
    duration: "03/2023 – 06/2023",
  },
  {
    institution: "ALX Software Engineering — Cohort 12",
    degree: "Full-Stack Web Development Programme",
    duration: "01/2023 – 04/2023",
  },
  {
    institution: "Faculty of Science, Zagazig University",
    degree: "B.Sc. in Microbiology and Chemistry",
    duration: "10/2017 – 10/2021",
  },
];

export const contactInfo = [
  { icon: <FaPhoneAlt />, title: "Phone", des: "(+20) 127 525 6896" },
  { icon: <FaEnvelope />, title: "Email", des: "nermen.morgan99@gmail.com" },
  { icon: <FaMapMarkerAlt />, title: "Location", des: "Heliopolis, Cairo, Egypt" },
];

export const stats = [
  { num: 3, suffix: "+", text: "Years of experience" },
  { num: 24, text: "Technologies mastered" },
  { num: 7, text: "Projects completed" },
];
