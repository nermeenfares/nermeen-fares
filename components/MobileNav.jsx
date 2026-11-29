"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sheet, SheetTrigger, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { CiMenuFries } from "react-icons/ci";
import { useEffect, useState } from "react";

const sectionLinks = [
  { name: "About", path: "#about" },
  { name: "Experience", path: "#experience" },
  { name: "Skills", path: "#skills" },
  { name: "Services", path: "#services" },
  { name: "Projects", path: "#projects" },
  { name: "Contact", path: "#contact" },
];

const MobileNav = () => {
  const [activeSection, setActiveSection] = useState("#about");
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    if (!isHome) return;

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100;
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
    e.preventDefault();
    setIsOpen(false);
    const element = document.getElementById(path.substring(1));
    if (element) {
      setTimeout(() => {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 200);
    }
  };

  const handleLogoClick = (e) => {
    e.preventDefault();
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger
        className="flex justify-center items-center p-2 text-stone-800 hover:text-stone-950 transition-colors"
        aria-label="Open navigation menu"
      >
        <CiMenuFries className="text-[26px]" />
      </SheetTrigger>
      <SheetContent className="flex flex-col bg-[#fcfbf9] border-l border-[#e7e2d9] p-8">
        <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
        <div className="mt-12 mb-8 text-center border-b border-[#e7e2d9] pb-6">
          <a href="/" onClick={handleLogoClick} className="cursor-pointer">
            <span className="font-sans text-xl text-stone-900 font-bold tracking-tight">
              Nermeen Fares
            </span>
          </a>
        </div>
        <nav className="flex flex-col justify-center items-center gap-5">
          {sectionLinks.map((link, index) => {
            const isActive = isHome && activeSection === link.path;
            return (
              <a
                key={index}
                href={isHome ? link.path : `/${link.path}`}
                onClick={(e) => handleSectionClick(e, link.path)}
                aria-current={isActive ? "true" : undefined}
                className={`text-base font-serif transition-colors ${
                  isActive ? "text-[#d9532f] font-semibold" : "text-stone-700 hover:text-[#d9532f]"
                }`}
              >
                {link.name}
              </a>
            );
          })}
          <Link
            href="/resume"
            onClick={() => setIsOpen(false)}
            aria-current={pathname === "/resume" ? "page" : undefined}
            className={`text-base font-serif transition-colors ${
              pathname === "/resume" ? "text-[#d9532f] font-semibold" : "text-stone-700 hover:text-[#d9532f]"
            }`}
          >
            Resume
          </Link>
        </nav>
      </SheetContent>
    </Sheet>
  );
};

export default MobileNav;
