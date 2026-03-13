"use client";
import { motion } from "framer-motion";
import Image from "next/image";
const Photo = () => {
  return (
    <div className="w-full h-full relative flex justify-center items-center">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{
          opacity: 1,
          transition: { delay: 0.5, duration: 0.4, ease: "easeIn" },
        }}
        className="relative"
      >
        {/* Circle with subtle glow */}
        <div className="w-[250px] sm:w-[300px] xl:w-[506px] h-[250px] sm:h-[300px] xl:h-[506px] rounded-full border-[4px] border-[#22d3ee]/30 shadow-[0_0_40px_rgba(34,211,238,0.1)] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

        {/* Image Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{
            opacity: 1,
            scale: 1,
            transition: { delay: 1, duration: 0.5, ease: "easeOut" },
          }}
          className="w-[248px] sm:w-[298px] h-[248px] sm:h-[298px] xl:w-[498px] xl:h-[498px] mix-blend-lighten relative z-10"
        >
          <Image
            src="/assets/nermo.png"
            priority
            quality={100}
            fill
            alt="Nermeen Fares"
            className="object-contain"
            sizes="(max-width: 640px) 250px, (max-width: 768px) 300px, 498px"
          />
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Photo;
