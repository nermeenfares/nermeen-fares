import { experience } from "@/lib/data";
import { motion } from "framer-motion";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" },
  }),
};

const Experience = () => {
  return (
    <section id="experience" className="py-20">
      <div className="container mx-auto">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }}
          className="text-center mb-3"><span className="section-badge">My Journey</span></motion.div>
        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.5 }} className="h2 text-center mb-12 text-white">Experience</motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
          {experience.map((item, index) => (
            <motion.div key={index} custom={index} initial="hidden" whileInView="visible" viewport={{ once: true }}
              variants={fadeInUp} className="glass-card p-6 group hover:border-[#22d3ee]/20 transition-all duration-300">
              <div className="flex items-start justify-between gap-3 mb-3">
                <span className="text-[#22d3ee] text-xs font-semibold tracking-widest uppercase">{item.duration}</span>
                {item.featured && (
                  <span className="text-[10px] font-bold tracking-widest uppercase bg-[#22d3ee]/15 border border-[#22d3ee]/40 text-[#22d3ee] px-2.5 py-0.5 rounded-full whitespace-nowrap">
                    Featured
                  </span>
                )}
              </div>
              <h3 className="text-lg font-semibold mb-2 text-white group-hover:text-[#22d3ee] transition-colors">{item.position}</h3>
              <div className="flex items-center gap-2 mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#22d3ee] flex-shrink-0" />
                <p className="text-white/45 text-sm">{item.company}</p>
                {item.location && <span className="text-white/25 text-xs">— {item.location}</span>}
              </div>
              {item.des && (
                <p className="text-white/40 text-sm leading-relaxed">{item.des}</p>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
