import { speaking } from "@/lib/data";
import { motion } from "framer-motion";
import { FaMicrophoneAlt, FaHandsHelping, FaUsers } from "react-icons/fa";

const roleIcons = {
  Speaker: <FaMicrophoneAlt />,
  "Volunteer Mentor": <FaHandsHelping />,
  "Team Leader": <FaUsers />,
};

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" },
  }),
};

const Speaking = () => {
  return (
    <section id="speaking" className="py-20">
      <div className="container mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.5 }} className="text-center mb-3">
          <span className="section-badge">Beyond the Code</span>
        </motion.div>
        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }} className="h2 text-center mb-12 text-white">
          Speaking &amp; Community
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
          {speaking.map((item, index) => (
            <motion.div key={index} custom={index} initial="hidden" whileInView="visible" viewport={{ once: true }}
              variants={fadeInUp} className="glass-card p-6 group hover:border-[#22d3ee]/20 transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 flex-shrink-0 rounded-lg bg-[#22d3ee]/10 border border-[#22d3ee]/20 flex items-center justify-center text-[#22d3ee] text-xl group-hover:bg-[#22d3ee]/20 transition-all duration-300">
                  {roleIcons[item.role] || <FaMicrophoneAlt />}
                </div>
                <div className="flex-1">
                  <span className="text-[#22d3ee] text-xs font-semibold tracking-widest uppercase block mb-2">{item.year}</span>
                  <h3 className="text-lg font-semibold mb-1 text-white group-hover:text-[#22d3ee] transition-colors">{item.event}</h3>
                  <p className="text-[#22d3ee]/80 text-xs font-semibold uppercase tracking-wider mb-2">{item.role}</p>
                  <p className="text-white/45 text-sm leading-relaxed">{item.topic}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Speaking;
