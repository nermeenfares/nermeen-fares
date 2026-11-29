import Social from "@/components/Social";

const Footer = () => {
  return (
    <footer className="py-10 border-t border-[#e7e2d9] bg-[#f5f1ea]">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <h3 className="font-sans text-lg font-bold tracking-tight text-stone-900 mb-0.5">
              Nermeen Fares
            </h3>
            <p className="text-stone-500 text-xs font-mono">
              Front-End Developer · React &amp; Next.js · Heliopolis, Cairo, Egypt
            </p>
          </div>
          <div className="flex flex-col items-center md:items-end gap-3">
            <span className="text-xs font-mono text-[#b83d1c] bg-[#fbebe7] border border-[#f5c6bb] rounded px-3 py-1">
              ● Available for Opportunities
            </span>
            <Social containerStyles="flex gap-3" />
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-[#e7e2d9] text-center text-xs font-mono text-stone-500">
          <p>© {new Date().getFullYear()} Nermeen Fares. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
