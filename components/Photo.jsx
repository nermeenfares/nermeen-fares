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
        <div className="w-[220px] sm:w-[260px] xl:w-[380px] h-[220px] sm:h-[260px] xl:h-[380px] rounded-full border-[3px] border-[#22d3ee]/30 shadow-[0_0_30px_rgba(34,211,238,0.1)] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

        {/* Image Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{
            opacity: 1,
            scale: 1,
            transition: { delay: 1, duration: 0.5, ease: "easeOut" },
          }}
          className="w-[216px] sm:w-[256px] h-[216px] sm:h-[256px] xl:w-[372px] xl:h-[372px] mix-blend-lighten relative z-10"
        >
          <Image
            src="/assets/nermo.png"
            priority
            quality={80}
            fill
            alt="Nermeen Fares"
            className="object-contain"
            sizes="(max-width: 640px) 220px, (max-width: 768px) 260px, 372px"
          />
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Photo;
