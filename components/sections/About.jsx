import { motion } from "framer-motion";

const About = () => {
  return (
    <section id="about" className="py-20 section-glow">
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.5 }} className="text-center mb-3">
            <span className="section-badge">Who I Am</span>
          </motion.div>
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }} className="h2 text-center mb-10 text-white">About Me</motion.h2>
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }} className="glass-card p-8 md:p-10 hover:border-[#22d3ee]/20 transition-all duration-300">
            <p className="text-white/65 text-base leading-relaxed mb-5">
              Results-driven Front-End Developer with 3+ years of experience engineering high-performance React, Next.js, and TypeScript applications for AI platforms and enterprise systems. Featured Speaker at Google I/O Extended MENA, with a strong background in optimizing frontend architecture — cutting bundle sizes by 40% and improving LCP by 35%.
            </p>
            <p className="text-white/65 text-base leading-relaxed">
              Expert in real-time data streaming, scalable state management, and modular UI design systems. I think beyond the Figma file — owning user flow, performance, and maintainability across every layer of the front-end stack.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
