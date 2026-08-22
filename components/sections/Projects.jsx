import Image from "next/image";
import { FiExternalLink } from "react-icons/fi";
import { FaGithub } from "react-icons/fa";
import { projects } from "@/lib/data";
import { motion } from "framer-motion";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.15, duration: 0.5, ease: "easeOut" },
  }),
};

const Projects = () => {
  return (
    <section id="projects" className="py-20 section-glow">
      <div className="container mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.5 }} className="text-center mb-3">
          <span className="section-badge">My Work</span>
        </motion.div>
        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }} className="h2 text-center mb-12 text-white">Projects</motion.h2>
        <div className="space-y-10 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeInUp}
              className="glass-card p-7 flex flex-col lg:flex-row gap-8 items-start group
                hover:border-[#22d3ee]/20 hover:shadow-[0_0_40px_rgba(34,211,238,0.06)]
                transition-all duration-500"
            >
              <div className="w-full lg:w-[460px] flex-shrink-0">
                <div className="relative h-60 lg:h-72 w-full rounded-xl overflow-hidden border border-white/[0.06] group-hover:border-[#22d3ee]/25 transition-all duration-500">
                  <Image
                    src={project.image}
                    fill
                    loading="lazy"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    alt={`${project.title} project screenshot`}
                    sizes="(max-width: 1024px) 100vw, 460px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                  <div className="absolute inset-0 bg-[#22d3ee]/0 group-hover:bg-[#22d3ee]/5 transition-colors duration-500" />
                  <div className="absolute top-3 left-3 text-5xl font-extrabold text-white/[0.07] group-hover:text-white/[0.12] transition-colors duration-500 leading-none">
                    {project.num}
                  </div>
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0">
                    <span className="text-[10px] font-bold tracking-widest uppercase bg-[#22d3ee]/20 border border-[#22d3ee]/40 text-[#22d3ee] px-2.5 py-1 rounded-full backdrop-blur-sm">
                      Live
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex-1">
                <div className="flex items-center gap-2 mb-3 flex-wrap">
                  <h3 className="text-2xl font-bold text-white group-hover:text-[#22d3ee] transition-colors duration-300">
                    {project.title}
                  </h3>
                  {project.featured && (
                    <span className="text-[10px] font-bold tracking-widest uppercase bg-[#22d3ee]/15 border border-[#22d3ee]/40 text-[#22d3ee] px-2.5 py-1 rounded-full whitespace-nowrap">
                      Selected Project
                    </span>
                  )}
                </div>
                <p className="text-white/55 mb-5 leading-relaxed text-sm">{project.des}</p>
                {project.metrics && (
                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.metrics.map((m, i) => (
                      <div key={i} className="flex items-baseline gap-2 bg-[#22d3ee]/5 border border-[#22d3ee]/20 rounded-lg px-3 py-2">
                        <span className="text-[#22d3ee] text-lg font-bold leading-none">{m.value}</span>
                        <span className="text-white/55 text-[11px] leading-tight">{m.label}</span>
                      </div>
                    ))}
                  </div>
                )}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.stack.map((tech, i) => (
                    <span
                      key={i}
                      className="text-xs font-semibold text-[#22d3ee] bg-[#22d3ee]/10 border border-[#22d3ee]/20 rounded-full px-3 py-1
                        hover:bg-[#22d3ee]/20 hover:border-[#22d3ee]/40 transition-all duration-200 cursor-default"
                    >
                      {tech.name}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 btn-cyan px-5 py-2.5 text-xs rounded-lg font-semibold
                      hover:gap-3 hover:shadow-[0_8px_24px_-8px_rgba(34,211,238,0.5)] transition-all duration-200"
                  >
                    <FiExternalLink /> Live Site
                  </a>
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-5 py-2.5 text-xs rounded-lg font-semibold border border-white/[0.12] text-white/60 hover:border-[#22d3ee]/40 hover:text-white hover:bg-white/5 transition-all duration-200"
                    >
                      <FaGithub /> GitHub
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
