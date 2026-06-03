import { skills } from "@/lib/data";
import { motion } from "framer-motion";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.06, duration: 0.4, ease: "easeOut" },
  }),
};

const Skills = () => {
  return (
    <section id="skills" className="py-20 section-glow">
      <div className="container mx-auto">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }}
          className="text-center mb-3"><span className="section-badge">Tech Stack</span></motion.div>
        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.5 }} className="h2 text-center mb-12 text-white">Skills &amp; Technologies</motion.h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 md:gap-4 max-w-5xl mx-auto">
          {skills.map((skill, index) => (
            <motion.div key={index} custom={index} initial="hidden" whileInView="visible" viewport={{ once: true }}
              variants={fadeInUp} className="glass-card p-4 md:p-5 flex flex-col items-center justify-center gap-2 md:gap-3 group cursor-default
                hover:border-[#22d3ee]/20 hover:shadow-[0_0_30px_rgba(34,211,238,0.08)] transition-all duration-300">
              <div className="text-3xl text-white/40 group-hover:text-[#22d3ee] transition-colors duration-300">{skill.icon}</div>
              <p className="text-white/55 text-xs text-center group-hover:text-white/90 transition-colors duration-300">{skill.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
