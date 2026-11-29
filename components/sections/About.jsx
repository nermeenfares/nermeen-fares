const About = () => {
  return (
    <section id="about" className="py-10 md:py-14 border-b border-[#e7e2d9]/70">
      <div className="container mx-auto">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-2">
            <span className="editorial-tag">Who I Am</span>
          </div>
          <h2 className="h2 text-center mb-6 md:mb-8 text-stone-900">About Me</h2>
          <div className="p-6 md:p-8 bg-white border border-[#e7e2d9] rounded shadow-[2px_2px_0px_#e7e2d9]">
            <p className="text-stone-700 text-base md:text-lg leading-relaxed mb-6 font-medium">
              While building the auth flow at Genesis AI, I noticed our Zustand persist middleware was serializing the entire registration store to sessionStorage — including the password. Nobody flagged it. I redesigned the state shape, added an explicit whitelist, and documented why. That&apos;s how I work.
            </p>
            <p className="text-stone-600 text-base md:text-lg leading-relaxed">
              I&apos;ve shipped across 17 feature domains on a 6-person team — auth, RFPs, proposals, contracts, real-time dashboards — with React Query, TypeScript, and RTL support across four languages. I write specs before I open the editor, and I document the non-obvious so the next developer doesn&apos;t have to guess. Featured Speaker at Google I/O Extended MENA.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
