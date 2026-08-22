"use client";
import { useEffect, useRef } from "react";
import Photo from "./Photo";

const PhotoOrbit = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let animationId;
    let isVisible = true;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    };

    resize();
    window.addEventListener("resize", resize);

    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
    });
    observer.observe(canvas);

    const NUM = 90;
    const particles = Array.from({ length: NUM }, (_, i) => ({
      angle: (i / NUM) * Math.PI * 2,
      drift: 1 + (Math.random() - 0.5) * 0.15,
      size: 0.8 + Math.random() * 1.2,
      speed: 0.15 + Math.random() * 0.15,
      phase: Math.random() * Math.PI * 2,
    }));

    let rotation = 0;

    const animate = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      ctx.clearRect(0, 0, w, h);

      if (isVisible && !prefersReducedMotion) {
        const cx = w / 2;
        const cy = h / 2;
        const ringRadius = w * 0.52;

        rotation += 0.004;

        // Draw faint connection arcs between nearby particles
        ctx.strokeStyle = "rgba(34, 211, 238, 0.025)";
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        for (let i = 0; i < NUM; i++) {
          const a = particles[i];
          const angleA = a.angle + rotation * a.speed;
          const rA = ringRadius * a.drift;
          const xA = cx + Math.cos(angleA) * rA;
          const yA = cy + Math.sin(angleA) * rA;

          const b = particles[(i + 1) % NUM];
          const angleB = b.angle + rotation * b.speed;
          const rB = ringRadius * b.drift;
          const xB = cx + Math.cos(angleB) * rB;
          const yB = cy + Math.sin(angleB) * rB;

          ctx.moveTo(xA, yA);
          ctx.lineTo(xB, yB);
        }
        ctx.stroke();

        // Draw particles
        for (const p of particles) {
          const angle = p.angle + rotation * p.speed;
          const r = ringRadius * p.drift;
          const x = cx + Math.cos(angle) * r;
          const y = cy + Math.sin(angle) * r;

          const pulse = 1 + 0.3 * Math.sin(rotation * 2 + p.phase);
          const s = p.size * pulse;
          const alpha = 0.35 + 0.65 * ((r - ringRadius * 0.85) / (ringRadius * 0.3));

          ctx.fillStyle = `rgba(34, 211, 238, ${Math.min(alpha, 0.9)})`;
          ctx.beginPath();
          ctx.arc(x, y, s, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="relative w-[160px] sm:w-[200px] xl:w-[300px] h-[160px] sm:h-[200px] xl:h-[300px]">
      <div className="absolute inset-0 z-10">
        <Photo />
      </div>
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ zIndex: 5 }}
      />
    </div>
  );
};

export default PhotoOrbit;
