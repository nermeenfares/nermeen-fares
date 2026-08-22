"use client";
import { motion } from "framer-motion";
import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { BsArrowUpRight, BsGithub } from "react-icons/bs";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import Link from "next/link";
import Image from "next/image";
import WorkSliderBtn from "@/components/WorkSliderBtn";

const projects = [
  {
    num: "01",
    title: "MYM Company Website Landing Page",
    des: "Handled the frontend implementation of the company website UI using React.js and Material-UI.",
    stack: [{ name: "React.js" }, { name: "Javascript" }, { name: "MUI" }],
    image: "/assets/work/mym.png",
    live: "https://mym-react-js.vercel.app/",
    github: "https://github.com/nermeenfares/MYM-React-JS",
  },
  {
    num: "02",
    title: "CityLife",
    des: "Provide Al-Rehab residents vital local information with ability to interact with those different facilities like restaurants, cinemas, hospitals, transportation, banks, ..etc, integrated localization with admin dashboard",
    stack: [
      { name: "React.js" },
      { name: "node.js" },
      { name: "bootstrap" },
      { name: "stripe payment" },
    ],
    image: "/assets/work/citylife.png",
    live: "https://citylife-client.vercel.app/",
    github: "https://github.com/nermeenfares?tab=repositories",
  },
  {
    num: "03",
    title: "Nermeen Fares",
    des: "Developed social media platform with threaded post interactions and engagement features, increasing user participation by 50% through intuitive discussion flows. Implemented real-time like/comment system with optimized feed algorithms, achieving 40% improvement in content discovery and user retention.",
    stack: [
      { name: "React" },
      { name: "TypeScript" },
      { name: "Tailwind CSS" },
    ],
    image: "/assets/work/kalamna.png",
    live: "https://kalamna-alpha.vercel.app/",
    github: "https://github.com/nermeenfares/Kalamna",
  },
  {
    num: "04",
    title: "Red Robot",
    des: "A bold and modern digital experience crafted with precision. Designed and developed a high-impact web presence that reflects a cutting-edge brand identity with clean UI and dynamic interactions.",
    stack: [{ name: "React" }, { name: "Next.js" }, { name: "Tailwind CSS" }],
    image: "/assets/work/redrobot.png",
    live: "https://redrobot.dev/",
    github: "https://github.com/nermeenfares",
  },
  {
    num: "05",
    title: "Tripstick",
    des: "Travel planning platform that simplifies trip organization and discovery. Built an intuitive interface for exploring destinations, managing itineraries, and connecting travelers with seamless booking experiences.",
    stack: [{ name: "React" }, { name: "Node.js" }, { name: "Tailwind CSS" }],
    image: "/assets/work/tripstick.png",
    live: "https://www.tripstick.com/",
    github: "https://github.com/nermeenfares",
  },
  {
    num: "06",
    title: "Royal Nano",
    des: "Premium brand digital experience for Royal Nano — crafted with elegance and precision. Designed a luxury-focused interface that showcases products with refined aesthetics and smooth, engaging interactions.",
    stack: [{ name: "React" }, { name: "Next.js" }, { name: "GSAP" }],
    image: "/assets/work/royal-nano.png",
    live: "#",
    github: "https://github.com/nermeenfares",
  },
];

const Work = () => {
  const [project, setProject] = useState(projects[0]);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleSlideChange = (swiper) => {
    const currentIndex = swiper.activeIndex;
    setActiveIndex(currentIndex);
    setProject(projects[currentIndex]);
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        transition: { delay: 0.2, duration: 0.4, ease: "easeIn" },
      }}
      className="min-h-[80vh] flex flex-col justify-center py-12 xl:px-0"
    >
      <div className="container mx-auto">
        <div className="flex flex-col xl:flex-row xl:gap-[30px]">

          {/* LEFT: Project Info */}
          <div className="w-full xl:w-[50%] xl:h-[460px] flex flex-col xl:justify-between order-2 xl:order-none">
            <div className="flex flex-col gap-[30px] h-[50%]">

              {/* Animated outline number */}
              <motion.div
                key={project.num}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="text-8xl leading-none font-extrabold text-transparent text-outline"
              >
                {project.num}
              </motion.div>

              {/* Project title */}
              <motion.h2
                key={project.title}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.05 }}
                className="text-[28px] font-bold text-white leading-tight group-hover:text-accent-hover transition-colors duration-300"
              >
                {project.title}
              </motion.h2>

              {/* Description */}
              <motion.p
                key={project.des}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="text-white/60 leading-relaxed"
              >
                {project.des}
              </motion.p>

              {/* Stack badges */}
              <motion.ul
                key={project.title + "-stack"}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.15 }}
                className="flex flex-wrap gap-3"
              >
                {project.stack.map((element, index) => (
                  <li
                    key={index}
                    className="
                      text-sm font-medium text-accent-hover
                      px-3 py-1 rounded-full
                      border border-accent-hover/30
                      bg-accent-hover/5
                      hover:bg-accent-hover/15 hover:border-accent-hover
                      transition-all duration-300 cursor-default
                    "
                  >
                    {element.name}
                  </li>
                ))}
              </motion.ul>

              {/* Divider */}
              <div className="border border-white/20"></div>

              {/* Action buttons */}
              <motion.div
                key={project.title + "-btns"}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.2 }}
                className="flex items-center gap-4"
              >
                {/* Live button */}
                <Link href={project.live} target="_blank" rel="noopener noreferrer">
                  <TooltipProvider delayDuration={100}>
                    <Tooltip>
                      <TooltipTrigger className="
                        w-[70px] h-[70px] rounded-full
                        bg-white/5 border border-white/10
                        flex justify-center items-center group
                        hover:bg-accent-hover/20 hover:border-accent-hover/60
                        hover:scale-110 hover:shadow-[0_0_20px_rgba(var(--accent-hover-rgb),0.3)]
                        transition-all duration-300
                      ">
                        <BsArrowUpRight className="text-white text-3xl group-hover:text-accent-hover group-hover:rotate-45 transition-all duration-300" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Live Project</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </Link>

                {/* GitHub button */}
                <Link href={project.github} target="_blank" rel="noopener noreferrer">
                  <TooltipProvider delayDuration={100}>
                    <Tooltip>
                      <TooltipTrigger className="
                        w-[70px] h-[70px] rounded-full
                        bg-white/5 border border-white/10
                        flex justify-center items-center group
                        hover:bg-white/10 hover:border-white/40
                        hover:scale-110 hover:shadow-[0_0_20px_rgba(255,255,255,0.1)]
                        transition-all duration-300
                      ">
                        <BsGithub className="text-white text-3xl group-hover:text-accent-hover group-hover:rotate-12 transition-all duration-300" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Github repo</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </Link>
              </motion.div>
            </div>
          </div>

          {/* RIGHT: Swiper / Image Slider */}
          <div className="w-full xl:w-[50%]">
            <Swiper
              spaceBetween={30}
              slidesPerView={1}
              className="xl:h-[520px] mb-12"
              onSlideChange={handleSlideChange}
            >
              {projects.map((proj, i) => (
                <SwiperSlide className="w-full" key={i}>
                  <div className="h-[460px] relative group flex justify-center items-center bg-pink-50/20 overflow-hidden rounded-lg">

                    {/* Dark overlay - fades out on hover */}
                    <div className="absolute top-0 bottom-0 w-full h-full bg-black/10 z-10 group-hover:bg-black/0 transition-all duration-500" />

                    {/* Shimmer border on hover */}
                    <div className="
                      absolute inset-0 z-20 rounded-lg opacity-0
                      group-hover:opacity-100 transition-opacity duration-500
                      pointer-events-none
                      ring-2 ring-accent-hover/50
                      shadow-[0_0_40px_rgba(var(--accent-hover-rgb),0.2),inset_0_0_40px_rgba(var(--accent-hover-rgb),0.05)]
                    " />

                    {/* Subtle gradient overlay that slides up on hover */}
                    <div className="
                      absolute bottom-0 left-0 right-0 h-1/3 z-10
                      bg-gradient-to-t from-black/60 to-transparent
                      translate-y-full group-hover:translate-y-0
                      transition-transform duration-500
                    " />

                    {/* Project title overlay on hover */}
                    <div className="
                      absolute bottom-0 left-0 right-0 z-20 p-6
                      translate-y-full group-hover:translate-y-0
                      transition-transform duration-500 delay-75
                    ">
                      <p className="text-white font-semibold text-lg tracking-wide drop-shadow-lg">
                        {proj.title}
                      </p>
                    </div>

                    {/* Image with zoom effect */}
                    <div className="relative w-full h-full overflow-hidden">
                      <Image
                        src={proj.image}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                        alt={proj.title}
                      />
                    </div>
                  </div>
                </SwiperSlide>
              ))}

              {/* Slider buttons */}
              <WorkSliderBtn
                btnStyles="bg-accent-hover hover:bg-accent-hover/80 hover:scale-110 text-primary text-[22px] w-[44px] h-[44px] flex justify-center items-center transition-all duration-300 rounded-full shadow-lg"
                containerStyles="flex gap-2 absolute right-0 bottom-[calc(50%_-_22px)] xl:bottom-0 z-20 w-full justify-between xl:w-max xl:justify-none"
                iconStyles=""
              />
            </Swiper>

            {/* Progress dots */}
            <div className="flex justify-center gap-2 mt-[-20px] mb-4 xl:hidden">
              {projects.map((_, i) => (
                <div
                  key={i}
                  className={`h-1.5 rounded-full transition-all duration-300 ${i === activeIndex
                    ? "w-6 bg-accent-hover"
                    : "w-1.5 bg-white/20"
                    }`}
                />
              ))}
            </div>
          </div>

        </div>
      </div>
    </motion.section>
  );
};

export default Work;