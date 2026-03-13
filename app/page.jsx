"use client";
import Social from "@/components/Social";
import Photo from "@/components/Photo";
import Stats from "@/components/Stats";
import React from "react";
import { FiDownload, FiExternalLink } from "react-icons/fi";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaGithub } from "react-icons/fa";
import { FaHtml5, FaCss3, FaJs, FaReact, FaFigma, FaNodeJs } from "react-icons/fa";
import { SiTailwindcss, SiNextdotjs, SiTypescript } from "react-icons/si";
import Image from "next/image";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import CustomModal from "@/components/Modal";
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

const Home = () => {
  const [open, setOpen] = useState(false);
  const formRef = useRef();
  const [form, setForm] = useState({ lname: "", fname: "", phone: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleClose = () => setOpen(false);
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    emailjs
      .send("service_m3hrc8c", "template_y17rbse", {
        from_name: form.fname + " " + form.lname,
        to_name: "Nermeen",
        from_email: form.email,
        to_email: "nermen.morgan99@gmail.com",
        message: form.message,
      }, "Dfe5VG7z0Gur6dA6j")
      .then(() => {
        setOpen(true);
        setLoading(false);
        setForm({ lname: "", fname: "", email: "", phone: "", message: "" });
      }, (error) => {
        setLoading(false);
        console.log(error);
        alert("Something went wrong. Please try again.");
      });
  };

  const handleDownload = () => {
    window.open("https://drive.google.com/file/d/1_EjvT2nVy6XsPRmpqSqYBzxdODSay62C/view?usp=sharing");
  };

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const projects = [
    {
      num: "01",
      title: "Genesis AI Marketplace",
      des: "I built the entire front-end for this AI model marketplace from the ground up. The idea was simple — give developers one place to discover, compare, and integrate AI models without jumping between different providers. I worked on the model browsing UI, the live prompt playground, user auth flows, and made sure everything felt fast and intuitive. It was the kind of project where the product kept evolving, so building with flexibility in mind was key.",
      stack: [{ name: "React" }, { name: "TypeScript" }, { name: "Tailwind CSS" }, { name: "React Router" }, { name: "REST APIs" }],
      image: "/assets/work/genesis_ai.svg",
      live: "https://genesisaimarketplace.ai/",
      github: null,
    },
    {
      num: "02",
      title: "Royal Nano Ceramic",
      des: "Royal Nano Ceramic came to me needing a website that felt as premium as the service they offer — nano ceramic car coatings and paint protection for high-end vehicles. I designed and coded the full site: a luxury dark aesthetic with gold accents, a service breakdown section, a before/after gallery, and a WhatsApp booking flow that actually converts. The client saw a noticeable jump in online inquiries within the first month.",
      stack: [{ name: "Next.js" }, { name: "Tailwind CSS" }, { name: "Framer Motion" }, { name: "Responsive Design" }],
      image: "/assets/work/royal_nano.svg",
      live: "https://royalnanoceramic.com/home",
      github: null,
    },
  ];

  const services = [
    { num: "01", title: "React & Next.js Development", des: "Building fast, scalable web apps with clean component architecture and server-side rendering." },
    { num: "02", title: "Responsive UI Design", des: "Pixel-perfect interfaces that look and feel great on every screen size, from mobile to widescreen." },
    { num: "03", title: "API Integration", des: "Connecting your front-end smoothly to any REST or GraphQL backend, with proper error handling and loading states." },
    { num: "04", title: "Performance Optimization", des: "Auditing and fixing slow load times, large bundles, and render bottlenecks for a snappier user experience." },
    { num: "05", title: "TypeScript & Clean Code", des: "Writing maintainable, type-safe code that future-you (or your team) will actually appreciate." },
    { num: "06", title: "State Management", des: "Setting up Redux, Zustand, or Context API correctly so your app's data flows without headaches." },
  ];

  const experience = [
    { company: "Blackrock Technologies", position: "Front-End Web Developer", duration: "Dec 2023 – Jun 2024" },
    { company: "MYM Group", position: "Front-End Developer Intern", duration: "Aug 2023 – Dec 2024" },
    { company: "Sync Intern's", position: "Front-End Developer Intern", duration: "Jul 2023 – Aug 2023" },
    { company: "Upwork", position: "Freelance Front-End Developer", duration: "Aug 2019 – Feb 2024" },
  ];

  const skills = [
    { icon: <FaHtml5 />, name: "HTML 5" },
    { icon: <FaCss3 />, name: "CSS 3" },
    { icon: <FaJs />, name: "JavaScript" },
    { icon: <SiTypescript />, name: "TypeScript" },
    { icon: <FaReact />, name: "React.js" },
    { icon: <SiNextdotjs />, name: "Next.js" },
    { icon: <SiTailwindcss />, name: "Tailwind CSS" },
    { icon: <FaNodeJs />, name: "Node.js" },
    { icon: <FaFigma />, name: "Figma" },
  ];

  const contactInfo = [
    { icon: <FaPhoneAlt />, title: "Phone", des: "(+20) 127 525 6896" },
    { icon: <FaEnvelope />, title: "Email", des: "nermen.morgan99@gmail.com" },
    { icon: <FaMapMarkerAlt />, title: "Location", des: "Giza, Cairo, Egypt" },
  ];

  return (
    <>
      <CustomModal
        handleClose={handleClose}
        open={open}
        body={
          <div className="flex flex-col justify-center items-center gap-4">
            <p className="text-[#22d3ee] text-xl font-semibold text-center">Message received! I'll be in touch soon.</p>
            <button onClick={handleClose} className="btn-cyan px-6 py-2 rounded-lg font-semibold text-sm">Close</button>
          </div>
        }
      />

      {/* ── HERO ── */}
      <section id="home" className="relative min-h-screen flex items-center py-16 overflow-hidden">
        {/* Radial glow */}
        <div className="absolute inset-0 hero-glow pointer-events-none" />
        {/* Animated particles — CSS only, no JS overhead */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="absolute rounded-full opacity-[0.06]"
              style={{
                width: `${Math.random() * 300 + 100}px`,
                height: `${Math.random() * 300 + 100}px`,
                background: "radial-gradient(circle, #22d3ee, transparent)",
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animation: `float ${10 + i * 3}s ease-in-out infinite alternate`,
                animationDelay: `${i * 1.5}s`,
              }}
            />
          ))}
        </div>

        <div className="container mx-auto relative z-10">
          <div className="flex flex-col xl:flex-row items-center justify-between gap-12">
            <div className="text-center xl:text-left flex-1">
              <span className="section-badge">Available for Work</span>
              <h1 className="h1 mb-6 text-white">
                Hi, I&apos;m <br />
                <span className="text-[#22d3ee] relative inline-block">
                  Nermeen Fares
                  <svg className="absolute -bottom-2 left-0 w-full" height="4" viewBox="0 0 300 4" fill="none">
                    <path d="M0 2 Q75 4 150 2 Q225 0 300 2" stroke="#22d3ee" strokeWidth="2" strokeOpacity="0.5" fill="none" />
                  </svg>
                </span>
              </h1>
              <p className="text-base text-[#22d3ee] font-semibold mb-3 tracking-widest uppercase">Front-End Developer</p>
              <p className="max-w-[520px] mb-8 text-white/55 text-base leading-relaxed">
                I build fast, polished web experiences using React, Next.js, and TypeScript. I care about the details — clean code, smooth interactions, and interfaces that users actually enjoy.
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <button
                  onClick={() => scrollTo("contact")}
                  className="btn-cyan px-7 py-3 text-sm rounded-lg font-semibold"
                >
                  Let&apos;s Work Together
                </button>
                <button
                  onClick={handleDownload}
                  className="flex items-center gap-2 px-7 py-3 text-sm rounded-lg font-semibold border border-white/[0.12] text-white/70 hover:border-[#22d3ee]/40 hover:text-white transition-all duration-200"
                >
                  Resume <FiDownload />
                </button>
              </div>
              <div className="mt-8">
                <Social
                  containerStyles="flex gap-4 justify-center xl:justify-start"
                  iconStyles="w-10 h-10 border border-white/[0.1] rounded-full flex justify-center items-center text-white/50 text-base hover:border-[#22d3ee]/50 hover:text-[#22d3ee] transition-all duration-300"
                />
              </div>
            </div>
            <div className="flex-1 flex justify-center">
              <Photo />
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <Stats />

      {/* ── ABOUT ── */}
      <section id="about" className="py-20 section-glow">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-3"><span className="section-badge">Who I Am</span></div>
            <h2 className="h2 text-center mb-10 text-white">About Me</h2>
            <div className="glass-card p-8 md:p-10">
              <p className="text-white/65 text-base leading-relaxed mb-5">
                I'm a Front-End developer with a genuine love for building things that look great and work even better. My stack is centered around React and Next.js, but I'm comfortable jumping across TypeScript, Tailwind, and whatever the project calls for.
              </p>
              <p className="text-white/65 text-base leading-relaxed">
                What drives me is the combination of design and engineering — I'm not just here to implement a Figma file. I think about user flow, performance, and maintainability. I've worked with startups and agencies alike, and I'm always looking for the next challenge that pushes me to grow.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── EXPERIENCE ── */}
      <section id="experience" className="py-20">
        <div className="container mx-auto">
          <div className="text-center mb-3"><span className="section-badge">My Journey</span></div>
          <h2 className="h2 text-center mb-12 text-white">Experience</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
            {experience.map((item, index) => (
              <div key={index} className="glass-card p-6 group">
                <span className="text-[#22d3ee] text-xs font-semibold tracking-widest uppercase block mb-3">{item.duration}</span>
                <h3 className="text-lg font-semibold mb-2 text-white group-hover:text-[#22d3ee] transition-colors">{item.position}</h3>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#22d3ee] flex-shrink-0" />
                  <p className="text-white/45 text-sm">{item.company}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SKILLS ── */}
      <section id="skills" className="py-20 section-glow">
        <div className="container mx-auto">
          <div className="text-center mb-3"><span className="section-badge">Tech Stack</span></div>
          <h2 className="h2 text-center mb-12 text-white">Skills &amp; Technologies</h2>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-5 gap-4 max-w-4xl mx-auto">
            {skills.map((skill, index) => (
              <div key={index} className="glass-card p-5 flex flex-col items-center justify-center gap-3 group cursor-default">
                <div className="text-3xl text-white/40 group-hover:text-[#22d3ee] transition-colors duration-300">{skill.icon}</div>
                <p className="text-white/55 text-xs text-center group-hover:text-white/90 transition-colors duration-300">{skill.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section id="services" className="py-20">
        <div className="container mx-auto">
          <div className="text-center mb-3"><span className="section-badge">What I Offer</span></div>
          <h2 className="h2 text-center mb-12 text-white">Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto">
            {services.map((service, index) => (
              <div key={index} className="glass-card p-6 group">
                <span className="text-4xl font-extrabold text-white/[0.04] group-hover:text-white/[0.07] transition-colors leading-none block mb-4">{service.num}</span>
                <h3 className="text-base font-bold mb-2 text-white group-hover:text-[#22d3ee] transition-colors duration-300">{service.title}</h3>
                <p className="text-white/45 text-sm leading-relaxed">{service.des}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section id="projects" className="py-20 section-glow">
        <div className="container mx-auto">
          <div className="text-center mb-3"><span className="section-badge">My Work</span></div>
          <h2 className="h2 text-center mb-12 text-white">Projects</h2>
          <div className="space-y-10 max-w-6xl mx-auto">
            {projects.map((project, index) => (
              <div key={index} className="glass-card p-7 flex flex-col lg:flex-row gap-8 items-start group">
                {/* Image */}
                <div className="w-full lg:w-[460px] flex-shrink-0">
                  <div className="relative h-60 lg:h-72 w-full rounded-xl overflow-hidden border border-white/[0.06] group-hover:border-[#22d3ee]/20 transition-colors duration-300">
                    <Image src={project.image} fill className="object-cover transition-transform duration-500 group-hover:scale-[1.02]" alt={project.title} />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                    <div className="absolute top-3 left-3 text-4xl font-extrabold text-white/[0.07]">{project.num}</div>
                  </div>
                </div>
                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-[#22d3ee] transition-colors duration-300">{project.title}</h3>
                  <p className="text-white/55 mb-5 leading-relaxed text-sm">{project.des}</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.stack.map((tech, i) => (
                      <span key={i} className="text-xs font-semibold text-[#22d3ee] bg-[#22d3ee]/10 border border-[#22d3ee]/20 rounded-full px-3 py-1">
                        {tech.name}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-3">
                    <a href={project.live} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-2 btn-cyan px-5 py-2.5 text-xs rounded-lg font-semibold">
                      <FiExternalLink /> Live Site
                    </a>
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noopener noreferrer"
                        className="flex items-center gap-2 px-5 py-2.5 text-xs rounded-lg font-semibold border border-white/[0.12] text-white/60 hover:border-[#22d3ee]/40 hover:text-white transition-all duration-200">
                        <FaGithub /> GitHub
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="py-20">
        <div className="container mx-auto">
          <div className="text-center mb-3"><span className="section-badge">Let&apos;s Connect</span></div>
          <h2 className="h2 text-center mb-12 text-white">Contact</h2>
          <div className="flex flex-col xl:flex-row gap-10 max-w-6xl mx-auto">
            <div className="flex-1">
              <form onSubmit={handleSubmit} ref={formRef} className="glass-card flex flex-col gap-4 p-8">
                <h3 className="text-xl text-[#22d3ee] font-semibold mb-1">Let&apos;s work together</h3>
                <p className="text-white/45 text-sm mb-2">Have a project in mind? I&apos;d love to hear about it.</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input name="fname" onChange={handleChange} value={form.fname} type="text" placeholder="First name"
                    className="bg-white/[0.04] border-white/[0.08] text-white placeholder:text-white/25 focus:border-[#22d3ee]/30 focus:ring-0 rounded-lg" />
                  <Input name="lname" onChange={handleChange} value={form.lname} type="text" placeholder="Last name"
                    className="bg-white/[0.04] border-white/[0.08] text-white placeholder:text-white/25 focus:border-[#22d3ee]/30 focus:ring-0 rounded-lg" />
                  <Input name="email" onChange={handleChange} value={form.email} type="email" placeholder="Email"
                    className="bg-white/[0.04] border-white/[0.08] text-white placeholder:text-white/25 focus:border-[#22d3ee]/30 focus:ring-0 rounded-lg" />
                  <Input name="phone" onChange={handleChange} value={form.phone} type="tel" placeholder="Phone number"
                    className="bg-white/[0.04] border-white/[0.08] text-white placeholder:text-white/25 focus:border-[#22d3ee]/30 focus:ring-0 rounded-lg" />
                </div>
                <Textarea onChange={handleChange} name="message" value={form.message}
                  className="h-32 bg-white/[0.04] border-white/[0.08] text-white placeholder:text-white/25 focus:border-[#22d3ee]/30 focus:ring-0 rounded-lg"
                  placeholder="Tell me about your project..." />
                <button type="submit" disabled={loading} className="btn-cyan px-6 py-3 rounded-lg font-semibold text-sm w-fit disabled:opacity-60">
                  {loading ? "Sending..." : "Send message →"}
                </button>
              </form>
            </div>
            <div className="flex-1 flex items-center xl:justify-end">
              <ul className="flex flex-col gap-6 w-full">
                {contactInfo.map((item, index) => (
                  <li key={index} className="flex items-center gap-5">
                    <div className="w-14 h-14 glass-card flex items-center justify-center text-xl text-[#22d3ee] flex-shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-white/35 text-xs uppercase tracking-wider mb-1">{item.title}</p>
                      <h3 className="text-sm font-medium text-white">{item.des}</h3>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="py-10 border-t border-white/[0.06]">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div>
              <h3 className="text-lg font-bold mb-0.5 text-white">Nermeen <span className="text-[#22d3ee]">.</span></h3>
              <p className="text-white/35 text-xs">Front-End Developer · React &amp; Next.js</p>
            </div>
            <div className="flex flex-col items-center md:items-end gap-3">
              <span className="text-xs text-[#22d3ee] bg-[#22d3ee]/10 border border-[#22d3ee]/20 rounded-full px-3 py-1">
                ● Available for Opportunities
              </span>
              <Social containerStyles="flex gap-3"
                iconStyles="w-9 h-9 border border-white/[0.1] rounded-full flex justify-center items-center text-white/45 hover:border-[#22d3ee]/50 hover:text-[#22d3ee] transition-all duration-300" />
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-white/[0.06] text-center text-white/25 text-xs">
            <p>© {new Date().getFullYear()} Nermeen Fares · All Rights Reserved</p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Home;
