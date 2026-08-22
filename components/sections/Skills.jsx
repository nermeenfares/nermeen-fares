import { skills } from "@/lib/data";
import { motion } from "framer-motion";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.04, duration: 0.4, ease: "easeOut" },
  }),
};

const categories = [
  { key: "frontend", label: "Frontend", description: "Core stack for building modern web apps." },
  { key: "backend", label: "Backend & Integration", description: "Connecting the front-end to data and services." },
  { key: "design", label: "Design Tools", description: "Translating design into production-ready UI." },
  { key: "workflow", label: "Workflow", description: "How I ship and collaborate." },
];

const Skills = () => {
  return (
    <section id="skills" className="py-20 section-glow">
      <div className="container mx-auto">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }}
          className="text-center mb-3"><span className="section-badge">Tech Stack</span></motion.div>
        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.5 }} className="h2 text-center mb-12 text-white">Skills &amp; Technologies</motion.h2>

        <div className="max-w-5xl mx-auto space-y-10">
          {categories.map((cat) => (
            <motion.div key={cat.key} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.5 }}>
              <div className="flex items-baseline justify-between mb-4 px-1">
                <h3 className="text-white text-base md:text-lg font-semibold tracking-wide">{cat.label}</h3>
                <p className="text-white/40 text-xs hidden sm:block">{cat.description}</p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                {skills[cat.key].map((skill, index) => (
                  <motion.div key={`${cat.key}-${index}`} custom={index} initial="hidden" whileInView="visible" viewport={{ once: true }}
                    variants={fadeInUp} className="glass-card p-4 flex flex-col items-center justify-center gap-2 group cursor-default
                      hover:border-[#22d3ee]/20 hover:shadow-[0_0_30px_rgba(34,211,238,0.08)] transition-all duration-300">
                    <div className="text-2xl md:text-3xl text-white/40 group-hover:text-[#22d3ee] transition-colors duration-300">{skill.icon}</div>
                    <p className="text-white/55 text-[11px] md:text-xs text-center group-hover:text-white/90 transition-colors duration-300 leading-tight">{skill.name}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
