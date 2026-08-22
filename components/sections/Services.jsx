import { services } from "@/lib/data";
import { motion } from "framer-motion";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.08, duration: 0.45, ease: "easeOut" },
  }),
};

const Services = () => {
  return (
    <section id="services" className="py-20">
      <div className="container mx-auto">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }}
          className="text-center mb-3"><span className="section-badge">What I Offer</span></motion.div>
        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.5 }} className="h2 text-center mb-12 text-white">Services</motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <motion.div key={index} custom={index} initial="hidden" whileInView="visible" viewport={{ once: true }}
              variants={fadeInUp} className="glass-card p-6 group hover:border-[#22d3ee]/20 hover:shadow-[0_0_30px_rgba(34,211,238,0.06)] transition-all duration-300">
              <span className="text-4xl font-extrabold text-white/[0.04] group-hover:text-white/[0.07] transition-colors leading-none block mb-4">{service.num}</span>
              <h3 className="text-base font-bold mb-2 text-white group-hover:text-[#22d3ee] transition-colors duration-300">{service.title}</h3>
              <p className="text-white/45 text-sm leading-relaxed">{service.des}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
