import { FiDownload, FiExternalLink } from "react-icons/fi";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaGithub } from "react-icons/fa";
import { FaHtml5, FaCss3, FaJs, FaReact, FaFigma, FaNodeJs, FaGitAlt, FaChartLine, FaGlobe, FaProjectDiagram } from "react-icons/fa";
import { SiTailwindcss, SiNextdotjs, SiTypescript, SiReactrouter, SiFramer, SiMui, SiSocketdotio, SiStripe } from "react-icons/si";
import React from "react";

export const projects = [
  {
    num: "01",
    title: "Genesis AI Marketplace",
    des: "I built the entire front-end for this AI model marketplace from the ground up. The idea was simple — give developers one place to discover, compare, and integrate AI models without jumping between different providers. I worked on the model browsing UI, the live prompt playground, user auth flows, and made sure everything felt fast and intuitive. It was the kind of project where the product kept evolving, so building with flexibility in mind was key.",
    stack: [{ name: "React" }, { name: "TypeScript" }, { name: "Tailwind CSS" }, { name: "React Router" }, { name: "REST APIs" }],
    image: "/assets/work/genesis.png",
    live: "https://genesisaimarketplace.ai/",
    github: null,
  },
  {
    num: "02",
    title: "Royal Nano Ceramic",
    des: "Royal Nano Ceramic came to me needing a website that felt as premium as the service they offer — nano ceramic car coatings and paint protection for high-end vehicles. I designed and coded the full site: a luxury dark aesthetic with gold accents, a service breakdown section, a before/after gallery, and a WhatsApp booking flow that actually converts. The client saw a noticeable jump in online inquiries within the first month.",
    stack: [{ name: "Next.js" }, { name: "Tailwind CSS" }, { name: "Framer Motion" }, { name: "Responsive Design" }],
    image: "/assets/work/royal-nano.png",
    live: "https://royalnanoceramic.com/home",
    github: null,
  },
  {
    num: "03",
    title: "Red Robot",
    des: "A bold and modern digital experience crafted with precision. Designed and developed a high-impact web presence that reflects a cutting-edge brand identity with clean UI, sharp typography, and dynamic interactions that leave a lasting impression.",
    stack: [{ name: "React" }, { name: "Next.js" }, { name: "Tailwind CSS" }],
    image: "/assets/work/redrobot.png",
    live: "https://redrobot.dev/",
    github: null,
  },
  {
    num: "04",
    title: "Tripstick",
    des: "Travel planning platform that simplifies trip organization and discovery. Built an intuitive interface for exploring destinations, managing itineraries, and connecting travelers with seamless, enjoyable booking experiences.",
    stack: [{ name: "React" }, { name: "Node.js" }, { name: "Tailwind CSS" }],
    image: "/assets/work/tripstick.png",
    live: "https://www.tripstick.com/",
    github: null,
  },
];

export const services = [
  { num: "01", title: "React & Next.js Development", des: "Building fast, scalable web apps with clean component architecture and server-side rendering." },
  { num: "02", title: "Responsive UI Design", des: "Pixel-perfect interfaces that look and feel great on every screen size, from mobile to widescreen." },
  { num: "03", title: "API Integration", des: "Connecting your front-end smoothly to any REST or GraphQL backend, with proper error handling and loading states." },
  { num: "04", title: "Performance Optimization", des: "Auditing and fixing slow load times, large bundles, and render bottlenecks for a snappier user experience." },
  { num: "05", title: "TypeScript & Clean Code", des: "Writing maintainable, type-safe code that future-you (or your team) will actually appreciate." },
  { num: "06", title: "State Management", des: "Setting up Redux, Zustand, or Context API correctly so your app's data flows without headaches." },
];

export const experience = [
  {
    company: "Genesis AI",
    position: "Front-End Developer",
    duration: "01/2026 – Present",
    location: "Cairo, Egypt",
    des: "Built UI components for AI-driven marketplace features (validation, mapping, search) supporting provider–client workflows.",
  },
  {
    company: "(Part-Time Contract)",
    position: "Front-End Developer",
    duration: "01/2025 – Present",
    des: "Built and optimized real-time IoT dashboards and ERP systems, and integrated databases to display live data and analytics. Developed interactive charts and data visualizations for monitoring and insights.",
  },
  {
    company: "Elnady Engineering",
    position: "Front-End Developer Intern",
    duration: "02/2025 – 04/2025",
    des: "Optimized SidLab's main website (https://my.sidlab.se/) using React and Tailwind CSS, improving page load times by 30% and enhancing user interface responsiveness across desktop and mobile platforms.",
  },
  {
    company: "Red Robot",
    position: "Front-End Developer Intern",
    duration: "03/2024 – 05/2024",
    des: "Monorepo (Linux): Developed scalable backend integrations and built UI screens & functionality for company website.",
  },
  {
    company: "Blackrock Technologies",
    position: "Front-End Developer",
    duration: "12/2023 – 11/2024",
    des: "Crafted and integrated over 50 responsive UI components for the company website using React.js and Material-UI, ensuring seamless performance across applications and browsers, based on Figma designs, to enhance workflows and user experience.",
  },
  {
    company: "Instar Group",
    position: "React JS Intern",
    duration: "06/2023 – 08/2023",
    location: "Tunisia",
    des: null,
  },
];

export const skills = [
  { icon: <FaHtml5 />, name: "HTML 5" },
  { icon: <FaCss3 />, name: "CSS 3" },
  { icon: <FaJs />, name: "JavaScript" },
  { icon: <SiTypescript />, name: "TypeScript" },
  { icon: <FaReact />, name: "React.js" },
  { icon: <SiNextdotjs />, name: "Next.js" },
  { icon: <SiTailwindcss />, name: "Tailwind CSS" },
  { icon: <FaNodeJs />, name: "Node.js" },
  { icon: <FaFigma />, name: "Figma" },
  { icon: <FaGitAlt />, name: "Git" },
  { icon: <SiReactrouter />, name: "React Router" },
  { icon: <SiFramer />, name: "Framer Motion" },
  { icon: <FaNodeJs />, name: "REST APIs" },
  { icon: <SiMui />, name: "Material-UI" },
  { icon: <SiSocketdotio />, name: "WebSockets" },
  { icon: <FaChartLine />, name: "Data Visualization" },
  { icon: <FaGlobe />, name: "i18n (Internationalization)" },
  { icon: <SiStripe />, name: "Stripe" },
  { icon: <FaProjectDiagram />, name: "SignalR" },
];

export const contactInfo = [
  { icon: <FaPhoneAlt />, title: "Phone", des: "(+20) 127 525 6896" },
  { icon: <FaEnvelope />, title: "Email", des: "nermen.morgan99@gmail.com" },
  { icon: <FaMapMarkerAlt />, title: "Location", des: "Giza, Cairo, Egypt" },
];

export const stats = [
  { num: 2, text: "Years of experience" },
  { num: 18, text: "Technologies mastered" },
  { num: 7, text: "Projects completed" },
];
