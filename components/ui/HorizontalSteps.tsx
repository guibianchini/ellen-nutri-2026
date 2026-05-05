"use client";

import React, {
  Children,
  useRef,
  useState,
  useEffect,
  useCallback,
} from "react";
import { useInView } from "framer-motion";

interface HorizontalStepsProps {
  children: React.ReactNode;
  className?: string;
}

export default function HorizontalSteps({
  children,
  className = "",
}: HorizontalStepsProps) {
  const items = Children.toArray(children);
  const count = items.length;

  const scrollRef = useRef<HTMLDivElement>(null);
  const nudgeDone = useRef(false);
  const [activeIndex, setActiveIndex] = useState(0);

  // Nudge: rola levemente para a direita e volta, sinalizando que há mais conteúdo
  const isInView = useInView(scrollRef, { once: true, margin: "-80px" });
  useEffect(() => {
    if (!isInView || nudgeDone.current) return;
    // Só executa em mobile (lg = 1024px)
    if (window.innerWidth >= 1024) return;
    nudgeDone.current = true;

    const el = scrollRef.current;
    if (!el) return;

    const timer = setTimeout(() => {
      el.scrollTo({ left: 72, behavior: "smooth" });
      setTimeout(() => {
        el.scrollTo({ left: 0, behavior: "smooth" });
      }, 600);
    }, 900);

    return () => clearTimeout(timer);
  }, [isInView]);

  // Dots: atualiza dot ativo conforme scroll
  const handleScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const cardWidth = el.scrollWidth / count;
    const index = Math.round(el.scrollLeft / cardWidth);
    setActiveIndex(Math.min(index, count - 1));
  }, [count]);

  return (
    <div className={className}>
      {/* Scroll container */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="overflow-x-auto pb-3"
        style={{
          scrollSnapType: "x mandatory",
          WebkitOverflowScrolling: "touch",
        }}
      >
        <div
          className="flex flex-row items-stretch gap-3 md:gap-4"
          style={{ minWidth: "max-content" }}
        >
          {items.map((item, i) => (
            <React.Fragment key={i}>
              <div
                className="w-[76vw] sm:w-[58vw] md:w-[45vw] lg:w-auto lg:flex-1 max-w-162.5 shrink-0 lg:shrink cursor-default"
                style={{ scrollSnapAlign: "start" }}
              >
                {item}
              </div>

              {i < items.length - 1 && (
                <div
                  className="hidden lg:flex items-center justify-center px-2 shrink-0 text-marrom-rosado"
                  aria-hidden="true"
                >
                  <svg
                    width="32"
                    height="16"
                    viewBox="0 0 32 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <line
                      x1="0"
                      y1="8"
                      x2="24"
                      y2="8"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                    <polyline
                      points="20,3 28,8 20,13"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinejoin="round"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Dots — visíveis só em mobile */}
      <div
        className="flex lg:hidden justify-center gap-2 mt-4"
        aria-hidden="true"
      >
        {items.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              const el = scrollRef.current;
              if (!el) return;
              const cardWidth = el.scrollWidth / count;
              el.scrollTo({ left: cardWidth * i, behavior: "smooth" });
            }}
            className={[
              "rounded-full transition-all duration-300",
              i === activeIndex
                ? "w-5 h-2 bg-marrom-rosado"
                : "w-2 h-2 bg-marrom-rosado/30",
            ].join(" ")}
            aria-label={`Ir para o passo ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
