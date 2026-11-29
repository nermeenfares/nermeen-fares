import Image from "next/image";
import { FiExternalLink } from "react-icons/fi";
import { FaGithub } from "react-icons/fa";
import { projects } from "@/lib/data";

const Projects = () => {
  return (
    <section id="projects" className="py-10 md:py-14 border-b border-[#e7e2d9]/70">
      <div className="container mx-auto">
        <div className="text-center mb-2">
          <span className="editorial-tag">My Work</span>
        </div>
        <h2 className="h2 text-center mb-6 md:mb-8 text-stone-900">Projects</h2>

        <div className="space-y-6 md:space-y-8 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <article
              key={index}
              className="p-6 md:p-8 bg-white border border-[#e7e2d9] rounded shadow-[2px_2px_0px_#e7e2d9] hover:border-[#d9532f] transition-all"
            >
              <div className="flex flex-col lg:flex-row gap-8 items-start">
                {/* Visual */}
                <div className="w-full lg:w-[460px] flex-shrink-0">
                  <div className="relative h-60 lg:h-72 w-full rounded overflow-hidden border border-[#e7e2d9] bg-[#f5f1ea]">
                    <Image
                      src={project.image}
                      fill
                      loading="lazy"
                      className="object-cover object-top transition-transform duration-500 hover:scale-105"
                      alt={`${project.title} project screenshot`}
                      sizes="(max-width: 1024px) 100vw, 460px"
                    />
                    <div className="absolute top-3 left-3 text-4xl font-serif font-bold text-stone-900/10 leading-none">
                      {project.num}
                    </div>
                  </div>
                </div>

                {/* Details */}
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-3 flex-wrap">
                    <h3 className="font-serif text-2xl font-medium text-stone-900">
                      {project.title}
                    </h3>
                    {project.featured && (
                      <span className="text-[10px] font-mono font-bold tracking-widest uppercase bg-[#fbebe7] border border-[#f5c6bb] text-[#d9532f] px-2.5 py-0.5 rounded">
                        Selected Project
                      </span>
                    )}
                  </div>

                  <p className="text-stone-600 mb-5 leading-relaxed text-sm md:text-base">
                    {project.des}
                  </p>

                  {project.metrics && (
                    <div className="flex flex-wrap gap-3 mb-5">
                      {project.metrics.map((m, i) => (
                        <div key={i} className="flex items-baseline gap-2 bg-[#fcfbf9] border border-[#e7e2d9] rounded px-3 py-1.5 shadow-[1px_1px_0px_#e7e2d9]">
                          <span className="text-[#d9532f] font-serif text-lg font-bold leading-none">{m.value}</span>
                          <span className="text-stone-500 text-xs font-mono leading-tight">{m.label}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.stack.map((tech, i) => (
                      <span
                        key={i}
                        className="text-xs font-mono px-2.5 py-1 text-stone-700 bg-[#f5f1ea] border border-[#e7e2d9] rounded"
                      >
                        {tech.name}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-terracotta px-5 py-2.5 text-xs flex items-center gap-2"
                      >
                        <FiExternalLink /> Live Site
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-editorial-subtle px-5 py-2.5 text-xs flex items-center gap-2"
                      >
                        <FaGithub /> GitHub
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
