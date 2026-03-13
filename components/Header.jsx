"use client";
import Link from "next/link";
import { Button } from "./ui/button";
import Nav from "./Nav";
import MobileNav from './MobileNav'
import { useEffect, useState } from "react";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleContactClick = (e) => {
    e.preventDefault();
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleLogoClick = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header
      className={`py-4 xl:py-5 text-white fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
        ? "bg-transparent backdrop-blur-lg border-b border-white/[0.06]"
        : "bg-transparent border-b border-transparent"
        }`}
    >
      <div className="container mx-auto flex justify-between items-center">
        <a href="/" onClick={handleLogoClick} className="cursor-pointer">
          <h1 className="text-2xl font-bold tracking-tight">
            Nermeen <span className="text-[#22d3ee] font-bold">.</span>
          </h1>
        </a>
        {/* desktop navbar */}
        <div className="hidden xl:flex items-center gap-8">
          <Nav />
          <a href="#contact" onClick={handleContactClick}>
            <Button className="btn-cyan px-5 py-2 text-sm font-semibold rounded-lg">
              Get in Touch
            </Button>
          </a>
        </div>
        {/* mobile nav */}
        <div className="xl:hidden">
          <MobileNav />
        </div>
      </div>
    </header>
  );
};

export default Header;
