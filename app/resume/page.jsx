"use client";
import { FaHtml5, FaCss3, FaJs, FaReact, FaFigma, FaNodeJs, FaSass, FaGitAlt, FaGithub, FaGitlab, FaMobileAlt } from "react-icons/fa";
import { SiTailwindcss, SiNextdotjs, SiTypescript, SiRemix, SiReactquery, SiRedux, SiShadcnui, SiExpress, SiDotnet, SiFirebase, SiAdobexd, SiMui } from "react-icons/si";
import { MdOutlineGroups } from "react-icons/md";

const about = {
  title: "About me",
  description:
    "Results-driven Front-End Developer with 3+ years of experience engineering high-performance React, Next.js, and TypeScript applications for AI platforms and enterprise systems. Featured Speaker at Google I/O Extended MENA.",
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
  icon: "/assets/resume/badge.svg",
  title: "My experience",
  des: "3+ years building high-performance front-end systems for AI platforms and enterprise products.",
  items: [
    { company: "Genesis AI", position: "Front-End Developer", duration: "10/2025 – Present", location: "Cairo, Egypt" },
    { company: "SpaceEcho", position: "Front-End Developer", duration: "01/2025 – 08/2025", location: "Remote, Egypt" },
    { company: "Elnady Engineering", position: "Front-End Engineer", duration: "02/2025 – 04/2025", location: "Cairo, Egypt" },
    { company: "Red Robot", position: "Front-End Engineer", duration: "03/2024 – 05/2024", location: "Remote, US" },
    { company: "Blackrock Technologies", position: "Front-End Developer", duration: "01/2023 – 12/2024", location: "Remote, UAE" },
    { company: "Instar Group", position: "React.js Intern", duration: "06/2023 – 08/2023", location: "Tunisia" },
  ],
};

const education = {
  icon: "/assets/resume/cap.svg",
  title: "My education",
  des: "Information Technology Institute (ITI) and ALX Software Engineering, on top of a B.Sc. from Zagazig University.",
  items: [
    { institution: "Information Technology Institute (ITI) — Cairo University Branch", degree: "Front-End and Cross Platform Mobile Development", duration: "03/2023 – 06/2023" },
    { institution: "ALX Software Engineering — Cohort 12", degree: "Full-Stack Web Development Programme", duration: "01/2023 – 04/2023" },
    { institution: "Faculty of Science, Zagazig University", degree: "B.Sc. in Microbiology and Chemistry", duration: "10/2017 – 10/2021" },
  ],
};

const skills = {
  title: "My skills",
  des: "Categorized by Frontend, Backend & Integration, Design Tools, and Workflow — matching the resume.",
  groups: [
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
  ],
};

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { ScrollArea } from "@/components/ui/scroll-area";
import { motion } from "framer-motion";

const Resume = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { delay: 2.4, duration: 0.4, ease: "easeIn" } }}
      className="min-h-[80vh] flex items-center justify-center py-12 xl:py-0"
    >
      <div className="container mx-auto">
        <Tabs defaultValue="experience" className="flex flex-col xl:flex-row gap-[60px]">
          <TabsList className="flex flex-col w-full max-w-[380px] mx-auto xl:mx-0 gap-6">
            <TabsTrigger value="experience">Experience</TabsTrigger>
            <TabsTrigger value="education">Education</TabsTrigger>
            <TabsTrigger value="skills">Skills</TabsTrigger>
            <TabsTrigger value="about">About me</TabsTrigger>
          </TabsList>
          <div className="min-h-[70vh] w-full">
            <TabsContent value="experience" className="w-full">
              <div className="flex flex-col gap-[30px] text-center xl:text-left">
                <h3 className="text-4xl font-bold">{experience.title}</h3>
                <p className="max-w-[600px] text-white/60 mx-auto xl:mx-0">{experience.des}</p>
                <ScrollArea className="h-[400px]">
                  <ul className="grid grid-cols-1 lg:grid-cols-2 gap-[30px]">
                    {experience.items.map((item, index) => (
                      <li key={index} className="bg-[#232329] h-[184px] py-6 px-10 rounded-xl flex flex-col justify-center items-center lg:items-start gap-1">
                        <span className="text-accent-hover">{item.duration}</span>
                        <h3 className="text-xl max-w-[260px] min-h-[60px] text-center lg:text-left">{item.position}</h3>
                        <div className="flex items-center gap-3">
                          <span className="w-[6px] h-[6px] rounded-full bg-accent-hover"></span>
                          <p className="text-white/60">{item.company}</p>
                          {item.location && <p className="text-white/40 text-xs">— {item.location}</p>}
                        </div>
                      </li>
                    ))}
                  </ul>
                </ScrollArea>
              </div>
            </TabsContent>

            <TabsContent value="education" className="w-full">
              <div className="flex flex-col gap-[30px] text-center xl:text-left">
                <h3 className="text-4xl font-bold">{education.title}</h3>
                <p className="max-w-[600px] text-white/60 mx-auto xl:mx-0">{education.des}</p>
                <ScrollArea className="h-[400px]">
                  <ul className="grid grid-cols-1 lg:grid-cols-2 gap-[30px]">
                    {education.items.map((item, index) => (
                      <li key={index} className="bg-[#232329] h-[184px] py-6 px-10 rounded-xl flex flex-col justify-center items-center lg:items-start gap-1">
                        <span className="text-accent-hover">{item.duration}</span>
                        <h3 className="text-xl max-w-[260px] min-h-[60px] text-center lg:text-left">{item.degree}</h3>
                        <div className="flex items-center gap-3">
                          <span className="w-[6px] h-[6px] rounded-full bg-accent-hover"></span>
                          <p className="text-white/60">{item.institution}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </ScrollArea>
              </div>
            </TabsContent>

            <TabsContent value="skills" className="w-full h-full">
              <div className="flex flex-col gap-[30px]">
                <div className="flex flex-col gap-[30px] text-center xl:text-left">
                  <h3 className="text-4xl font-bold">{skills.title}</h3>
                  <p className="max-w-[600px] text-white/60 mx-auto xl:mx-0">{skills.des}</p>
                </div>
                <div className="flex flex-col gap-8">
                  {skills.groups.map((group) => (
                    <div key={group.label}>
                      <h4 className="text-white text-base font-semibold mb-3 uppercase tracking-wider">{group.label}</h4>
                      <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4">
                        {group.list.map((item, index) => (
                          <li key={index}>
                            <TooltipProvider delayDuration={100}>
                              <Tooltip>
                                <TooltipTrigger className="w-full h-[120px] bg-[#232329] rounded-xl flex justify-center items-center group">
                                  <div className="text-5xl group-hover:text-accent-hover transition-all duration-300">{item.icon}</div>
                                </TooltipTrigger>
                                <TooltipContent>
                                  <p className="capitalize">{item.name}</p>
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
            </TabsContent>

            <TabsContent value="about" className="w-full text-center xl:text-left">
              <div className="flex flex-col gap-[20px]">
                <h3 className="text-4xl font-bold">{about.title}</h3>
                <p className="max-w-[680px] text-white/60 xl:mx-0">{about.description}</p>
                <hr />
                <ul className="grid grid-cols-1 xl:grid-cols-2 gap-y-6 max-w-[680px] mx-auto xl:mx-0">
                  {about.info.map((item, index) => (
                    <li className="flex items-center justify-center xl:justify-start gap-4" key={index}>
                      <span className="text-white/60">{item.fieldName}</span>
                      <span className="text-small">{item.fieldValue}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </motion.div>
  );
};

export default Resume;
