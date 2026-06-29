"use client";

import { motion } from "framer-motion";

export const fadeUp = {
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.7, ease: "easeOut" }
} as const;

export const MotionDiv = motion.div;
export const MotionSection = motion.section;
