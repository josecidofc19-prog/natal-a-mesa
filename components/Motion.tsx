"use client";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const r = useReducedMotion();
  return (
    <motion.div className={className} initial={r ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

export function ClipImage({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const r = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);
  return (
    <motion.div ref={ref} className={`relative overflow-hidden ${className}`}
      initial={r ? false : { clipPath: "inset(12% 0 0 0)", opacity: 0 }} whileInView={{ clipPath: "inset(0% 0 0 0)", opacity: 1 }}
      viewport={{ once: true, margin: "-60px" }} transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}>
      <motion.div style={r ? undefined : { y, scale: 1.16 }} className="absolute inset-0">{children}</motion.div>
    </motion.div>
  );
}
