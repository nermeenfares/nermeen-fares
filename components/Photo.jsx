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
        <div className="w-[200px] sm:w-[240px] xl:w-[340px] h-[200px] sm:h-[240px] xl:h-[340px] rounded-full border-[3px] border-[#22d3ee]/30 shadow-[0_0_30px_rgba(34,211,238,0.1)] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

        {/* Image Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{
            opacity: 1,
            scale: 1,
            transition: { delay: 1, duration: 0.5, ease: "easeOut" },
          }}
          className="w-[196px] sm:w-[236px] h-[196px] sm:h-[236px] xl:w-[332px] xl:h-[332px] mix-blend-lighten relative z-10"
        >
          <Image
            src="/assets/nermo.png"
            priority
            quality={80}
            fill
            alt="Nermeen Fares"
            className="object-contain"
            sizes="(max-width: 640px) 200px, (max-width: 768px) 240px, 332px"
          />
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Photo;
