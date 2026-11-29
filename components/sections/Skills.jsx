import { skills } from "@/lib/data";

const categories = [
  { key: "frontend", label: "Frontend", description: "Core stack for building modern web apps." },
  { key: "backend", label: "Backend & Integration", description: "Connecting the front-end to data and services." },
  { key: "design", label: "Design Tools", description: "Translating design into production-ready UI." },
  { key: "workflow", label: "Workflow", description: "How I ship and collaborate." },
];

const Skills = () => {
  return (
    <section id="skills" className="py-10 md:py-14 border-b border-[#e7e2d9]/70">
      <div className="container mx-auto">
        <div className="text-center mb-2">
          <span className="editorial-tag">Tech Stack</span>
        </div>
        <h2 className="h2 text-center mb-6 md:mb-8 text-stone-900">Skills &amp; Technologies</h2>

        <div className="max-w-5xl mx-auto space-y-6 md:space-y-8">
          {categories.map((cat) => (
            <div key={cat.key}>
              <div className="flex items-baseline justify-between mb-4 px-1">
                <h3 className="text-stone-900 text-base md:text-lg font-serif font-medium">{cat.label}</h3>
                <p className="text-stone-500 text-xs font-mono hidden sm:block">{cat.description}</p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                {skills[cat.key].map((skill, index) => (
                  <div
                    key={`${cat.key}-${index}`}
                    className="p-4 bg-white border border-[#e7e2d9] rounded shadow-[2px_2px_0px_#e7e2d9] flex flex-col items-center justify-center gap-2 group cursor-default hover:border-[#d9532f] transition-all"
                  >
                    <div className="text-2xl md:text-3xl text-stone-600 group-hover:text-[#d9532f] transition-colors">{skill.icon}</div>
                    <p className="text-stone-700 text-[11px] md:text-xs text-center font-mono group-hover:text-stone-950 transition-colors leading-tight">{skill.name}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
