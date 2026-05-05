"use client";

import { motion } from "framer-motion";

interface TextRevealProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  id?: string;
  /** Delay between each word in seconds */
  stagger?: number;
  /** Initial delay before the first word appears */
  delay?: number;
}

const wordVariant = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 220, damping: 42 },
  },
} as const;

export default function TextReveal({
  text,
  as: Tag = "h2",
  className = "",
  id,
  stagger = 0.07,
  delay = 0,
}: TextRevealProps) {
  const words = text.split(" ");
  // motion[Tag] resolves to motion.h1 / motion.h2 / etc.
  const MotionEl = motion[Tag];

  return (
    <MotionEl
      id={id}
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      transition={{ staggerChildren: stagger, delayChildren: delay }}
    >
      {words.map((word, i) => (
        <motion.span
          key={i}
          variants={wordVariant}
          style={{ display: "inline-block", marginRight: "0.3em" }}
        >
          {word}
        </motion.span>
      ))}
    </MotionEl>
  );
}
