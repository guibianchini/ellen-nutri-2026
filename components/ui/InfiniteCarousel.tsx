"use client";

import { useRef, useState, Children } from "react";
import { motion, useMotionValue, useAnimationFrame } from "framer-motion";

interface InfiniteCarouselProps {
  children: React.ReactNode;
  speed?: number;
  gap?: number;
  className?: string;
}

export default function InfiniteCarousel({
  children,
  speed = 50,
  gap = 24,
  className = "",
}: InfiniteCarouselProps) {
  const innerRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const [paused, setPaused] = useState(false);

  const items = Children.toArray(children);

  useAnimationFrame((_, delta) => {
    if (paused) return;

    const loopWidth = innerRef.current ? innerRef.current.scrollWidth / 2 : 0;

    if (loopWidth === 0) return;

    const current = x.get();
    const next = current - speed * (delta / 1000);

    if (next <= -loopWidth) {
      x.set(next + loopWidth);
    } else {
      x.set(next);
    }
  });

  return (
    <div
      className={`overflow-hidden ${className}`}
      style={{
        maskImage:
          "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
      }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <motion.div
        ref={innerRef}
        style={{
          x,
          display: "flex",
          gap: `${gap}px`,
          width: "max-content",
        }}
      >
        {items}
        {items}
      </motion.div>
    </div>
  );
}
