import { services } from "@/lib/data";

const Services = () => {
  return (
    <section id="services" className="py-10 md:py-14 border-b border-[#e7e2d9]/70">
      <div className="container mx-auto">
        <div className="text-center mb-2">
          <span className="editorial-tag">What I Offer</span>
        </div>
        <h2 className="h2 text-center mb-6 md:mb-8 text-stone-900">Services &amp; Consultations</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <div
              key={index}
              className="p-6 bg-white border border-[#e7e2d9] rounded shadow-[2px_2px_0px_#e7e2d9] hover:border-[#d9532f] transition-all flex flex-col justify-between"
            >
              <div>
                <span className="text-3xl font-serif font-bold text-stone-900/10 leading-none block mb-4">
                  {service.num}
                </span>
                <h3 className="text-lg font-serif font-medium mb-2 text-stone-900">
                  {service.title}
                </h3>
                <p className="text-stone-600 text-sm leading-relaxed">{service.des}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
