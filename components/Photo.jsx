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
        <div className="w-[160px] sm:w-[200px] xl:w-[300px] h-[160px] sm:h-[200px] xl:h-[300px] rounded-full border-[3px] border-[#22d3ee]/30 shadow-[0_0_30px_rgba(34,211,238,0.1)] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

        {/* Image Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{
            opacity: 1,
            scale: 1,
            transition: { delay: 1, duration: 0.5, ease: "easeOut" },
          }}
          className="w-[156px] sm:w-[196px] h-[156px] sm:h-[196px] xl:w-[292px] xl:h-[292px] mix-blend-lighten relative z-10"
        >
          <Image
            src="/assets/nermo.png"
            priority
            quality={80}
            fill
            alt="Nermeen Fares"
            className="object-contain"
            sizes="(max-width: 640px) 160px, (max-width: 768px) 200px, 292px"
          />
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Photo;
