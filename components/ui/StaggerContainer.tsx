"use client";

import { motion } from "framer-motion";
import { staggerContainer } from "@/lib/animations";
import type { Variants } from "framer-motion";

interface StaggerContainerProps {
  children: React.ReactNode;
  className?: string;
  variants?: Variants;
  once?: boolean;
}

export default function StaggerContainer({
  children,
  className = "",
  variants = staggerContainer,
  once = true,
}: StaggerContainerProps) {
  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-80px" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
