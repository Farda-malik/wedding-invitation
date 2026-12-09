"use client";

import { motion } from "framer-motion";

export const EASE = [0.22, 1, 0.36, 1]; // soft "expo-out"

/* Scroll reveal — gentle fade + short rise, transform/opacity only (GPU-friendly) */
export default function Reveal({ children, delay = 0, y = 26, className = "" }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 1.3, delay, ease: EASE }}
      style={{ willChange: "transform, opacity" }}
    >
      {children}
    </motion.div>
  );
}
