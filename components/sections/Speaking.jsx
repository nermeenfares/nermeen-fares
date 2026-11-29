import { speaking } from "@/lib/data";
import { FaMicrophoneAlt, FaHandsHelping, FaUsers } from "react-icons/fa";

const roleIcons = {
  Speaker: <FaMicrophoneAlt />,
  "Volunteer Mentor": <FaHandsHelping />,
  "Team Leader": <FaUsers />,
};

const Speaking = () => {
  return (
    <section id="speaking" className="py-10 md:py-14 border-b border-[#e7e2d9]/70">
      <div className="container mx-auto">
        <div className="text-center mb-2">
          <span className="editorial-tag">Beyond the Code</span>
        </div>
        <h2 className="h2 text-center mb-6 md:mb-8 text-stone-900">
          Speaking &amp; Community
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {speaking.map((item, index) => (
            <div
              key={index}
              className="p-6 bg-white border border-[#e7e2d9] rounded shadow-[2px_2px_0px_#e7e2d9] hover:border-[#d9532f] transition-all"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 flex-shrink-0 rounded bg-[#f5f1ea] border border-[#e7e2d9] flex items-center justify-center text-[#d9532f] text-xl">
                  {roleIcons[item.role] || <FaMicrophoneAlt />}
                </div>
                <div className="flex-1">
                  <div className="flex items-baseline justify-between gap-2 mb-1">
                    <span className="text-[#d9532f] text-xs font-mono font-semibold tracking-widest uppercase">{item.year}</span>
                    <span className="text-stone-500 text-xs font-mono uppercase">{item.role}</span>
                  </div>
                  <h3 className="text-lg font-serif font-medium mb-1 text-stone-900">{item.event}</h3>
                  <p className="text-stone-600 text-sm leading-relaxed">{item.topic}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Speaking;
