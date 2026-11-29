"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const sectionLinks = [
  { name: "About", path: "#about" },
  { name: "Experience", path: "#experience" },
  { name: "Skills", path: "#skills" },
  { name: "Services", path: "#services" },
  { name: "Projects", path: "#projects" },
  { name: "Contact", path: "#contact" },
];

const Nav = () => {
  const [activeSection, setActiveSection] = useState("#about");
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    if (!isHome) return;

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 120;

      for (let i = sectionLinks.length - 1; i >= 0; i--) {
        const id = sectionLinks[i].path.substring(1);
        const section = document.getElementById(id);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sectionLinks[i].path);
          return;
        }
      }
      setActiveSection("#about");
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome]);

  const handleSectionClick = (e, path) => {
    if (!isHome) return;
    e.preventDefault();
    const element = document.getElementById(path.substring(1));
    if (element) element.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <nav className="flex gap-6 items-center">
      {sectionLinks.map((link, index) => {
        const isActive = isHome && activeSection === link.path;
        return (
          <a
            key={index}
            href={isHome ? link.path : `/${link.path}`}
            onClick={(e) => handleSectionClick(e, link.path)}
            aria-current={isActive ? "location" : undefined}
            className={`text-xs uppercase tracking-wider font-mono transition-colors duration-150 relative py-1 ${
              isActive ? "text-[#b83d1c] font-semibold" : "text-stone-700 hover:text-[#d9532f]"
            }`}
          >
            {link.name}
            {isActive && (
              <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#d9532f] rounded-full" />
            )}
          </a>
        );
      })}

      <Link
        href="/resume"
        aria-current={pathname === "/resume" ? "page" : undefined}
        className={`text-xs uppercase tracking-wider font-mono transition-colors duration-150 relative py-1 ${
          pathname === "/resume" ? "text-[#b83d1c] font-semibold" : "text-stone-700 hover:text-[#d9532f]"
        }`}
      >
        Resume
        {pathname === "/resume" && (
          <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#d9532f] rounded-full" />
        )}
      </Link>
    </nav>
  );
};

export default Nav;
