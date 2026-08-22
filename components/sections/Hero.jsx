"use client";
import { useMemo } from "react";
import Social from "@/components/Social";
import PhotoOrbit from "@/components/PhotoOrbit";
import { FiDownload } from "react-icons/fi";
import { motion } from "framer-motion";

const Hero = () => {
  const orbs = useMemo(() =>
    [...Array(5)].map((_, i) => ({
      width: `${Math.random() * 200 + 80}px`,
      height: `${Math.random() * 200 + 80}px`,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      animation: `float ${10 + i * 3}s ease-in-out infinite alternate`,
      animationDelay: `${i * 1.5}s`,
    })),
  []);
  const handleDownload = () => {
    window.open("https://drive.google.com/file/d/19iToWvd2vUWRq3gyMg_GJTZjtDoU35Xf/view?usp=sharing");
  };

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="home" className="relative min-h-screen flex items-center py-12 xl:py-16 overflow-hidden">
      <div className="absolute inset-0 hero-glow pointer-events-none" />
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {orbs.map((orb, i) => (
          <div key={i} className="absolute rounded-full opacity-[0.06]"
            style={{
              width: orb.width,
              height: orb.height,
              background: "radial-gradient(circle, #22d3ee, transparent)",
              top: orb.top,
              left: orb.left,
              animation: orb.animation,
              animationDelay: orb.animationDelay,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto relative z-10">
        <div className="flex flex-col xl:flex-row items-center justify-between gap-8 xl:gap-10">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-center xl:text-left flex-1">
            <span className="section-badge">Available for Work</span>
            <h1 className="text-[36px] sm:text-[44px] xl:text-[56px] leading-[1.05] font-semibold tracking-tight mb-4 text-white">
              Hi, I&apos;m <br />
              <span className="text-[#22d3ee] relative inline-block">
                Nermeen Fares
                <svg className="absolute -bottom-2 left-0 w-full" height="4" viewBox="0 0 300 4" fill="none">
                  <path d="M0 2 Q75 4 150 2 Q225 0 300 2" stroke="#22d3ee" strokeWidth="2" strokeOpacity="0.5" fill="none" />
                </svg>
              </span>
            </h1>
            <p className="text-sm text-[#22d3ee] font-semibold mb-2 tracking-widest uppercase">Front-End Developer</p>
            <p className="max-w-[560px] mb-2 text-white/85 text-sm md:text-base font-medium leading-relaxed">
              Results-driven Front-End Developer with 3+ years engineering high-performance React, Next.js, and TypeScript applications for AI platforms and enterprise systems.
            </p>
            <p className="max-w-[520px] mb-6 text-white/55 text-sm leading-relaxed">
              I care about the details — clean code, smooth interactions, and interfaces that users actually enjoy. Featured Speaker at Google I/O Extended MENA.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <button onClick={() => scrollTo("contact")} aria-label="Let's Work Together" className="btn-cyan px-6 py-2.5 text-sm rounded-lg font-semibold">
                Let&apos;s Work Together
              </button>
              <button onClick={handleDownload} aria-label="Download Resume" className="flex items-center gap-2 px-6 py-2.5 text-sm rounded-lg font-semibold border border-white/[0.12] text-white/70 hover:border-[#22d3ee]/40 hover:text-white transition-all duration-200">
                Resume <FiDownload />
              </button>
            </div>
            <div className="mt-4">
              <Social
                containerStyles="flex gap-4 justify-center xl:justify-start"
                iconStyles="w-10 h-10 border border-white/[0.1] rounded-full flex justify-center items-center text-white/50 text-base hover:border-[#22d3ee]/50 hover:text-[#22d3ee] transition-all duration-300"
              />
            </div>
          </motion.div>
          <div className="flex-1 flex justify-center">
            <PhotoOrbit />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
