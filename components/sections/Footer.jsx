import Social from "@/components/Social";
import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="py-10 border-t border-white/[0.06]">
      <div className="container mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row justify-between items-center gap-6">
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
        </motion.div>
        <div className="mt-8 pt-6 border-t border-white/[0.06] text-center text-white/25 text-xs">
          <p>© {new Date().getFullYear()} Nermeen Fares · All Rights Reserved</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
