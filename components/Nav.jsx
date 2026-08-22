"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const links = [
  { name: "About", path: "#about" },
  { name: "Experience", path: "#experience" },
  { name: "Skills", path: "#skills" },
  { name: "Services", path: "#services" },
  { name: "Projects", path: "#projects" },
  { name: "Contact", path: "#contact" },
];

const Nav = () => {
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
    const targetId = path.substring(1);
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <nav className="flex gap-6">
      {links.map((link, index) => {
        const isActive = activeSection === link.path;
        return (
          <a
            key={index}
            href={link.path}
            onClick={(e) => handleClick(e, link.path)}
            aria-current={isActive ? "true" : undefined}
            className={`
              text-sm font-medium transition-all duration-200 relative py-1
              ${isActive
                ? "text-[#22d3ee]"
                : "text-white/80 hover:text-white"
              }
            `}
          >
            {link.name}
            {isActive && (
              <span className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[#22d3ee] rounded-full" />
            )}
          </a>
        );
      })}
    </nav>
  );
};

export default Nav;
