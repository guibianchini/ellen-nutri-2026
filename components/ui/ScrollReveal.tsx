"use client";

import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/animations";

import type { Variants } from "framer-motion";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  variants?: Variants;
  once?: boolean;
}

export default function ScrollReveal({
  children,
  className = "",
  delay = 0,
  variants = fadeInUp,
  once = true,
}: ScrollRevealProps) {
  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-80px" }}
      className={className}
      style={delay ? { transitionDelay: `${delay}s` } : undefined}
      custom={delay}
    >
      {children}
    </motion.div>
  );
}
