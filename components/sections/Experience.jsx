import { experience } from "@/lib/data";

const Experience = () => {
  return (
    <section id="experience" className="py-10 md:py-14 border-b border-[#e7e2d9]/70">
      <div className="container mx-auto">
        <div className="text-center mb-2">
          <span className="editorial-tag">My Journey</span>
        </div>
        <h2 className="h2 text-center mb-6 md:mb-8 text-stone-900">Experience</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {experience.map((item, index) => (
            <div
              key={index}
              className="p-6 bg-white border border-[#e7e2d9] rounded shadow-[2px_2px_0px_#e7e2d9] hover:border-[#d9532f] transition-colors"
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <span className="text-xs font-mono text-[#d9532f] font-semibold tracking-wider uppercase">
                  {item.duration}
                </span>
                {item.featured && (
                  <span className="text-[10px] font-mono font-bold tracking-widest uppercase bg-[#fbebe7] border border-[#f5c6bb] text-[#d9532f] px-2.5 py-0.5 rounded">
                    Featured
                  </span>
                )}
              </div>
              <h3 className="font-serif text-xl font-medium text-stone-900 mb-2">
                {item.position}
              </h3>
              <div className="flex items-center gap-2 mb-3 text-sm text-stone-600 font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-[#d9532f] flex-shrink-0" />
                <span>{item.company}</span>
                {item.location && <span className="text-stone-400">— {item.location}</span>}
              </div>
              {item.des && (
                <p className="text-stone-600 text-sm leading-relaxed">{item.des}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
