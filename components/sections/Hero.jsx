"use client";
import Link from "next/link";
import Social from "@/components/Social";
import Photo from "@/components/Photo";
import Stats from "@/components/Stats";
import { FiArrowUpRight, FiFileText } from "react-icons/fi";

const Hero = () => {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="flex flex-col min-h-[100svh] pt-12 sm:pt-20 border-b border-[#e7e2d9]/80"
    >
      <div className="container mx-auto flex-1 flex items-center pt-2 pb-6 sm:py-8">
        <div className="w-full flex flex-col-reverse lg:flex-row items-center justify-between gap-6 sm:gap-8 lg:gap-14">
          <div className="flex-1 max-w-2xl text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#f5f1ea] border border-[#e7e2d9] text-xs font-mono text-stone-700 mb-4">
              <span className="w-2 h-2 rounded-full bg-emerald-600" aria-hidden="true" />
              <span>Available for Work · Cairo, Egypt (GMT+2)</span>
            </div>

            <h1 className="h1 mb-2.5">
              Hi, I&apos;m <br />
              <span className="text-[#d9532f] font-sans font-bold tracking-tight">
                Nermeen Fares
              </span>
            </h1>

            <p className="text-xs uppercase font-mono tracking-widest text-[#b83d1c] font-semibold mb-4">
              Front-End Developer
            </p>

            <p className="text-base sm:text-lg text-stone-800 font-medium leading-relaxed mb-2.5">
              I find the bugs that live in the library, not the component. Front-End Developer with 3+ years owning complex React systems — auth flows, real-time dashboards, multi-domain B2B platforms.
            </p>

            <p className="text-sm text-stone-600 leading-relaxed mb-6">
              I write the spec before I open the editor, document the why behind every non-obvious decision, and leave codebases cleaner than I found them. Featured Speaker at Google I/O Extended MENA.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 mb-6">
              <button
                onClick={() => scrollTo("contact")}
                className="btn-terracotta px-5 py-2.5 text-xs sm:text-sm flex items-center gap-2"
                aria-label="Let's Work Together"
              >
                Let&apos;s Work Together
                <FiArrowUpRight className="text-base" aria-hidden="true" />
              </button>

              <Link
                href="/resume"
                className="btn-editorial-subtle px-5 py-2.5 text-xs sm:text-sm flex items-center gap-2"
                aria-label="View Resume"
              >
                Resume
                <FiFileText className="text-base text-stone-500" aria-hidden="true" />
              </Link>
            </div>

            <div className="pt-4 border-t border-[#e7e2d9] flex items-center gap-4">
              <Social />
            </div>
          </div>

          <div className="flex-shrink-0 mt-2 mb-4 lg:my-0">
            <Photo />
          </div>
        </div>
      </div>

      <Stats />
    </section>
  );
};

export default Hero;
