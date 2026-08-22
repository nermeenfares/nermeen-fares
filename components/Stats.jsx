"use client";
import CountUp from "react-countup";
import { stats } from "@/lib/data";
import { motion } from "framer-motion";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const itemAnim = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const Stats = () => {
  return (
    <section className="pt-4 pb-12 xl:pt-0 xl:pb-0">
      <div className="container mx-auto">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }}
          variants={container} className="flex flex-wrap gap-6 max-w-[80vw] mx-auto xl:max-w-none">
          {stats.map((item, index) => (
            <motion.div key={index} variants={itemAnim}
              className="flex-1 flex gap-4 items-center justify-center xl:justify-start">
              <span className="text-4xl xl:text-6xl font-extrabold flex items-baseline">
                <CountUp end={item.num} duration={5} delay={2} />
                {item.suffix && <span>{item.suffix}</span>}
              </span>
              <p className={`${item.text.length < 15 ? "max-w-[100px]" : "max-w-[150px]"} leading-snug text-white/80`}>{item.text}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default Stats;
