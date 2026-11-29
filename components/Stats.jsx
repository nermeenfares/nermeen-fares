import { stats } from "@/lib/data";

const Stats = () => {
  return (
    <div className="bg-[#f5f1ea] border-t border-[#e7e2d9]">
      <div className="container mx-auto">
        <dl className="grid grid-cols-3 divide-x divide-[#e7e2d9]">
          {stats.map((item, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-center text-center gap-1 py-3 sm:py-4 px-2"
            >
              <dd className="order-1 font-serif text-2xl sm:text-3xl md:text-4xl font-normal text-stone-900 tracking-tight leading-none">
                {item.num}{item.suffix || ""}
              </dd>
              <dt className="order-2 text-[10px] sm:text-xs uppercase tracking-wider font-mono text-stone-600 leading-tight">
                {item.text}
              </dt>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
};

export default Stats;
