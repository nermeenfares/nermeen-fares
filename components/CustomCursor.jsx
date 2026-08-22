"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const CustomCursor = () => {
  const [isHovering, setIsHovering] = useState(false);
  const isVisibleRef = useRef(false);
  const [, force] = useState(0);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 28, stiffness: 300, mass: 0.2 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const setVisible = (v) => {
      if (isVisibleRef.current === v) return;
      isVisibleRef.current = v;
      force((n) => n + 1);
    };

    const moveCursor = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisibleRef.current) setVisible(true);
    };

    const handleMouseOver = (e) => {
      const t = e.target;
      if (
        t.tagName.toLowerCase() === "a" ||
        t.tagName.toLowerCase() === "button" ||
        t.closest("a") ||
        t.closest("button")
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    const handlePointerLeave = () => setVisible(false);
    const handlePointerEnter = () => setVisible(true);

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handleMouseOver);
    document.documentElement.addEventListener("mouseleave", handlePointerLeave);
    document.documentElement.addEventListener("mouseenter", handlePointerEnter);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleMouseOver);
      document.documentElement.removeEventListener("mouseleave", handlePointerLeave);
      document.documentElement.removeEventListener("mouseenter", handlePointerEnter);
    };
  }, [cursorX, cursorY]);

  return (
    <motion.div
      className="custom-cursor fixed top-0 left-0 w-5 h-5 rounded-full pointer-events-none z-[9999]"
      style={{
        x: cursorXSpring,
        y: cursorYSpring,
        translateX: "-50%",
        translateY: "-50%",
        opacity: isVisibleRef.current ? 1 : 0,
        backgroundColor: "rgba(34, 211, 238, 0.3)",
        boxShadow: "0 0 12px 2px rgba(34, 211, 238, 0.4)",
        border: "1px solid rgba(34, 211, 238, 0.8)",
      }}
      animate={{
        scale: isHovering ? 1.6 : 1,
        opacity: isVisibleRef.current ? (isHovering ? 1 : 0.8) : 0,
      }}
      transition={{
        scale: { type: "spring", stiffness: 300, damping: 20 },
        opacity: { duration: 0.2 },
      }}
    />
  );
};

export default CustomCursor;
