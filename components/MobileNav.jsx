"use client";
import { Sheet, SheetTrigger, SheetContent } from "@/components/ui/sheet";
import { CiMenuFries } from "react-icons/ci";
import { useEffect, useState } from "react";

const links = [
  { name: "About", path: "#about" },
  { name: "Experience", path: "#experience" },
  { name: "Skills", path: "#skills" },
  { name: "Services", path: "#services" },
  { name: "Projects", path: "#projects" },
  { name: "Contact", path: "#contact" },
];

const MobileNav = () => {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      const sections = links.map(link => link.path.substring(1));
      const scrollPosition = window.scrollY + 100;
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(`#${sections[i]}`);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = (e, path) => {
    e.preventDefault();
    const element = document.getElementById(path.substring(1));
    if (element) element.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleLogoClick = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <Sheet>
      <SheetTrigger className="flex justify-center items-center" aria-label="Open navigation menu">
        <CiMenuFries className="text-[28px] text-white/70" />
      </SheetTrigger>
      <SheetContent className="flex flex-col bg-[#0b0d10] border-l border-white/[0.06]">
        <div className="mt-24 mb-10 text-center">
          <a href="/" onClick={handleLogoClick} className="cursor-pointer">
            <h1 className="text-3xl font-bold text-white">
              Nermeen <span className="text-[#22d3ee]">.</span>
            </h1>
          </a>
        </div>
        <nav className="flex flex-col justify-center items-center gap-6">
          {links.map((link, index) => (
              <a
                key={index}
                href={link.path}
                onClick={(e) => handleClick(e, link.path)}
                aria-current={activeSection === link.path ? "true" : undefined}
                className={`text-lg transition-all duration-200 ${activeSection === link.path ? "text-[#22d3ee]" : "text-white/60 hover:text-[#22d3ee]"}`}
              >
                {link.name}
              </a>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  );
};

export default MobileNav;
