"use client";
import { useState } from "react";
import Image from "next/image";
import { FiDownload } from "react-icons/fi";
import { FaHtml5, FaCss3, FaJs, FaReact, FaFigma, FaNodeJs, FaSass, FaGitAlt, FaGithub, FaGitlab } from "react-icons/fa";
import { SiTailwindcss, SiNextdotjs, SiTypescript, SiRemix, SiReactquery, SiRedux, SiShadcnui, SiExpress, SiDotnet, SiFirebase, SiAdobexd, SiMui } from "react-icons/si";
import { MdOutlineGroups } from "react-icons/md";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

const about = {
  title: "About me",
  description:
    "I find the bugs that live in the library, not the component. Front-End Developer with 3+ years owning complex React systems across AI platforms and enterprise products. Featured Speaker at Google I/O Extended MENA.",
  info: [
    { fieldName: "Full Name", fieldValue: "Nermeen Fares Maher" },
    { fieldName: "Title", fieldValue: "Front-End Developer · React / Next.js / TypeScript" },
    { fieldName: "Phone", fieldValue: "(+20) 127 525 6896" },
    { fieldName: "Email", fieldValue: "nermen.morgan99@gmail.com" },
    { fieldName: "Location", fieldValue: "Heliopolis, Cairo, Egypt" },
    { fieldName: "Nationality", fieldValue: "Egyptian" },
    { fieldName: "Languages", fieldValue: "Arabic, English, French" },
  ],
};

const experience = {
  title: "Experience",
  des: "3+ years building front-end systems for AI platforms and enterprise products.",
  items: [
    { company: "Genesis AI", position: "Front-End Developer", duration: "10/2025 – Present", location: "Cairo, Egypt" },
    { company: "SpaceEcho", position: "Front-End Developer", duration: "01/2025 – 08/2025", location: "Remote, Egypt" },
    { company: "Elnady Engineering", position: "Front-End Developer", duration: "02/2025 – 04/2025", location: "Cairo, Egypt" },
    { company: "Red Robot", position: "Front-End Developer", duration: "03/2024 – 05/2024", location: "Remote, US" },
    { company: "Blackrock Technologies", position: "Front-End Developer", duration: "01/2023 – 12/2024", location: "Remote, UAE" },
  ],
};

const earlyExperience = [
  { company: "Instar Group", position: "React.js Intern", duration: "06/2023 – 08/2023", location: "Tunisia" },
];

const education = {
  title: "Education",
  des: "Information Technology Institute (ITI) and ALX Software Engineering, plus a B.Sc. from Zagazig University.",
  items: [
    { institution: "Information Technology Institute (ITI) — Cairo University Branch", degree: "Front-End and Cross Platform Mobile Development", duration: "03/2023 – 06/2023" },
    { institution: "ALX Software Engineering — Cohort 12", degree: "Full-Stack Web Development Programme", duration: "01/2023 – 04/2023" },
    { institution: "Faculty of Science, Zagazig University", degree: "B.Sc. in Microbiology and Chemistry", duration: "10/2017 – 10/2021" },
  ],
};

const skillGroups = [
  {
    label: "Frontend",
    list: [
      { icon: <FaJs />, name: "JavaScript (ES6+)" },
      { icon: <SiTypescript />, name: "TypeScript" },
      { icon: <FaReact />, name: "React.js" },
      { icon: <SiNextdotjs />, name: "Next.js" },
      { icon: <SiRemix />, name: "Remix" },
      { icon: <SiReactquery />, name: "React Query" },
      { icon: <SiRedux />, name: "Redux Toolkit" },
      { icon: <SiTailwindcss />, name: "Tailwind CSS" },
      { icon: <SiShadcnui />, name: "shadcn/ui" },
      { icon: <FaHtml5 />, name: "HTML5" },
      { icon: <FaCss3 />, name: "CSS3" },
      { icon: <FaSass />, name: "SASS" },
      { icon: <SiMui />, name: "Material-UI" },
    ],
  },
  {
    label: "Backend & Integration",
    list: [
      { icon: <FaNodeJs />, name: "Node.js" },
      { icon: <SiExpress />, name: "Express.js" },
      { icon: <FaNodeJs />, name: "REST APIs" },
      { icon: <SiDotnet />, name: ".NET Integration" },
      { icon: <SiFirebase />, name: "Firebase" },
    ],
  },
  {
    label: "Design Tools",
    list: [
      { icon: <FaFigma />, name: "Figma" },
      { icon: <SiAdobexd />, name: "Adobe XD" },
    ],
  },
  {
    label: "Workflow",
    list: [
      { icon: <FaGitAlt />, name: "Git" },
      { icon: <FaGithub />, name: "GitHub" },
      { icon: <FaGitlab />, name: "GitLab" },
      { icon: <MdOutlineGroups />, name: "Agile Methodologies" },
    ],
  },
];

const tabs = [
  { value: "experience", label: "Experience" },
  { value: "education", label: "Education" },
  { value: "skills", label: "Skills" },
  { value: "about", label: "About me" },
];

const Resume = () => {
  const [active, setActive] = useState("experience");

  return (
    <div className="min-h-screen bg-[#fcfbf9] pt-24 pb-16">
      <div className="container mx-auto">

        {/* Header row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="editorial-tag mb-2 inline-block">My Background</span>
            <h1 className="h2 text-stone-900">Resume</h1>
          </div>
          <a
            href="https://drive.google.com/file/d/1_qEiLC0VI2OKmJsU2ZDTE_L-lEMN3v2Z/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-editorial-subtle px-5 py-2.5 text-xs flex items-center gap-2 w-fit"
          >
            <FiDownload className="text-base text-stone-500" aria-hidden="true" />
            Download PDF
          </a>
        </div>

        <div className="flex flex-col xl:flex-row gap-8 xl:gap-14">

          {/* Tab buttons */}
          <div className="flex xl:flex-col gap-2 overflow-x-auto xl:overflow-visible xl:w-[190px] xl:flex-shrink-0 pb-1 xl:pb-0">
            {tabs.map((tab) => (
              <button
                key={tab.value}
                onClick={() => setActive(tab.value)}
                className={`px-4 py-2.5 text-sm font-mono rounded border transition-all whitespace-nowrap cursor-pointer ${
                  active === tab.value
                    ? "bg-[#d9532f] text-white border-[#d9532f] shadow-[2px_2px_0px_#1c1917]"
                    : "bg-white text-stone-600 border-[#e7e2d9] hover:border-[#d9532f] hover:text-[#d9532f]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab content */}
          <div className="flex-1 min-w-0">

            {active === "experience" && (
              <div className="flex flex-col gap-6">
                <div>
                  <h2 className="h3 text-stone-900 mb-1">{experience.title}</h2>
                  <p className="text-stone-500 text-sm font-mono">{experience.des}</p>
                </div>
                <ul className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {experience.items.map((item, index) => (
                    <li key={index} className="p-5 bg-white border border-[#e7e2d9] rounded shadow-[2px_2px_0px_#e7e2d9] flex flex-col gap-1.5 hover:border-[#d9532f] transition-colors">
                      <span className="text-xs font-mono text-[#d9532f] font-medium">{item.duration}</span>
                      <h3 className="font-serif text-lg text-stone-900 leading-snug">{item.position}</h3>
                      <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#d9532f] flex-shrink-0" />
                        <p className="text-stone-700 text-sm">{item.company}</p>
                        {item.location && <p className="text-stone-400 text-xs">— {item.location}</p>}
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="mt-2">
                  <h3 className="text-xs font-mono font-semibold uppercase tracking-widest text-stone-400 mb-3">Early Experience</h3>
                  <ul className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {earlyExperience.map((item, index) => (
                      <li key={index} className="p-5 bg-[#f5f1ea] border border-[#e7e2d9] rounded flex flex-col gap-1.5">
                        <span className="text-xs font-mono text-stone-400 font-medium">{item.duration}</span>
                        <h3 className="font-serif text-lg text-stone-700 leading-snug">{item.position}</h3>
                        <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                          <span className="w-1.5 h-1.5 rounded-full bg-stone-400 flex-shrink-0" />
                          <p className="text-stone-500 text-sm">{item.company}</p>
                          {item.location && <p className="text-stone-400 text-xs">— {item.location}</p>}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {active === "education" && (
              <div className="flex flex-col gap-6">
                <div>
                  <h2 className="h3 text-stone-900 mb-1">{education.title}</h2>
                  <p className="text-stone-500 text-sm font-mono">{education.des}</p>
                </div>
                <ul className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {education.items.map((item, index) => (
                    <li key={index} className="p-5 bg-white border border-[#e7e2d9] rounded shadow-[2px_2px_0px_#e7e2d9] flex flex-col gap-1.5 hover:border-[#d9532f] transition-colors">
                      <span className="text-xs font-mono text-[#d9532f] font-medium">{item.duration}</span>
                      <h3 className="font-serif text-lg text-stone-900 leading-snug">{item.degree}</h3>
                      <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#d9532f] flex-shrink-0" />
                        <p className="text-stone-700 text-sm">{item.institution}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {active === "skills" && (
              <div className="flex flex-col gap-6">
                <div>
                  <h2 className="h3 text-stone-900 mb-1">Skills</h2>
                  <p className="text-stone-500 text-sm font-mono">Frontend, Backend & Integration, Design Tools, and Workflow.</p>
                </div>
                <div className="flex flex-col gap-7">
                  {skillGroups.map((group) => (
                    <div key={group.label}>
                      <h3 className="text-xs font-mono font-semibold uppercase tracking-widest text-stone-400 mb-3">{group.label}</h3>
                      <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-3">
                        {group.list.map((item, index) => (
                          <li key={index}>
                            <TooltipProvider delayDuration={100}>
                              <Tooltip>
                                <TooltipTrigger className="w-full h-[88px] bg-white border border-[#e7e2d9] rounded flex justify-center items-center group hover:border-[#d9532f] transition-colors">
                                  <div className="text-3xl text-stone-400 group-hover:text-[#d9532f] transition-colors">{item.icon}</div>
                                </TooltipTrigger>
                                <TooltipContent>
                                  <p className="capitalize font-mono text-xs">{item.name}</p>
                                </TooltipContent>
                              </Tooltip>
                            </TooltipProvider>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {active === "about" && (
              <div className="flex flex-col gap-6">
                <div className="flex flex-col sm:flex-row gap-6 items-start">
                  <div className="flex-shrink-0">
                    <div className="w-28 h-28 sm:w-36 sm:h-36 rounded overflow-hidden border border-[#e7e2d9] shadow-[2px_2px_0px_#e7e2d9]">
                      <Image
                        src="/assets/nermo.jpg"
                        alt="Nermeen Fares"
                        width={144}
                        height={144}
                        className="object-cover object-top w-full h-full"
                      />
                    </div>
                  </div>
                  <div>
                    <h2 className="h3 text-stone-900 mb-2">{about.title}</h2>
                    <p className="text-stone-600 leading-relaxed text-base">{about.description}</p>
                  </div>
                </div>
                <div className="p-6 bg-white border border-[#e7e2d9] rounded shadow-[2px_2px_0px_#e7e2d9]">
                  <ul className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                    {about.info.map((item, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="text-stone-400 text-xs font-mono uppercase tracking-wider pt-0.5 w-24 flex-shrink-0">{item.fieldName}</span>
                        <span className="text-stone-900 text-sm font-medium">{item.fieldValue}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

export default Resume;
