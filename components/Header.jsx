"use client";
import Nav from "./Nav";
import MobileNav from "./MobileNav";

const Header = () => {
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
    <header className="fixed top-0 left-0 right-0 z-40 py-3.5 bg-[#fcfbf9] border-b border-[#e7e2d9] shadow-[0_2px_12px_rgba(28,25,23,0.05)]">
      <div className="container mx-auto flex justify-between items-center">
        <a href="/" onClick={handleLogoClick} className="cursor-pointer group">
          <span className="font-sans text-xl text-stone-900 font-bold tracking-tight group-hover:text-[#d9532f] transition-colors">
            Nermeen Fares
          </span>
        </a>

        <div className="hidden xl:flex items-center gap-8">
          <Nav />
          <a
            href="#contact"
            onClick={handleContactClick}
            className="btn-terracotta px-5 py-2 text-xs font-semibold rounded leading-none"
          >
            Get in Touch
          </a>
        </div>

        <div className="xl:hidden">
          <MobileNav />
        </div>
      </div>
    </header>
  );
};

export default Header;
