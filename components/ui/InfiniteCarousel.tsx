"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  Children,
} from "react";
import { motion, type PanInfo } from "framer-motion";

interface InfiniteCarouselProps {
  children: React.ReactNode;
  speed?: number;
  gap?: number;
  className?: string;
  showControls?: boolean;
  showControllerButton?: boolean;
}

export default function InfiniteCarousel({
  children,
  speed = 50,
  gap = 24,
  className = "",
  showControls = false,
  showControllerButton = false,
}: InfiniteCarouselProps) {
  const innerRef = useRef<HTMLDivElement>(null);
  const holdTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pressWasHoldRef = useRef(false);
  const dragStartedRef = useRef(false);
  const [manualPaused, setManualPaused] = useState(false);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [pressPaused, setPressPaused] = useState(false);
  const [slideIndex, setSlideIndex] = useState(1);
  const [itemStep, setItemStep] = useState(0);
  const [animateSlide, setAnimateSlide] = useState(true);

  const items = Children.toArray(children);
  const count = items.length;
  const canLoop = count > 1;
  const paused = manualPaused || hoverPaused || pressPaused;
  const activeIndex =
    canLoop && count > 0 ? (((slideIndex - 1) % count) + count) % count : 0;
  const autoplayDelay = Math.max(2600, Math.round(5000 - speed * 30));
  const renderedItems = canLoop
    ? [items[count - 1], ...items, items[0]]
    : items;
  const targetX = canLoop && itemStep ? -slideIndex * itemStep : 0;

  const measure = useCallback(() => {
    const firstItem = innerRef.current?.firstElementChild;
    if (!firstItem) return;
    setItemStep(firstItem.getBoundingClientRect().width + gap);
  }, [gap]);

  useLayoutEffect(() => {
    measure();
  }, [measure, items.length]);

  useEffect(() => {
    setAnimateSlide(false);
    setSlideIndex(canLoop ? 1 : 0);
    requestAnimationFrame(() => setAnimateSlide(true));
  }, [canLoop, count]);

  useEffect(() => {
    if (!innerRef.current) return;
    const observer = new ResizeObserver(measure);
    observer.observe(innerRef.current);
    return () => observer.disconnect();
  }, [measure]);

  useEffect(() => {
    if (paused || !canLoop) return;
    const timer = setTimeout(() => {
      setAnimateSlide(true);
      setSlideIndex((value) => value + 1);
    }, autoplayDelay);

    return () => clearTimeout(timer);
  }, [autoplayDelay, canLoop, paused, slideIndex]);

  const goTo = (index: number) => {
    setAnimateSlide(true);
    setSlideIndex(index + 1);
    setManualPaused(true);
  };

  const handleAnimationComplete = () => {
    if (!canLoop) return;

    if (slideIndex === count + 1) {
      setAnimateSlide(false);
      setSlideIndex(1);
      requestAnimationFrame(() => setAnimateSlide(true));
    }

    if (slideIndex === 0) {
      setAnimateSlide(false);
      setSlideIndex(count);
      requestAnimationFrame(() => setAnimateSlide(true));
    }
  };

  const clearHoldTimer = () => {
    if (!holdTimerRef.current) return;
    clearTimeout(holdTimerRef.current);
    holdTimerRef.current = null;
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;

    clearHoldTimer();
    pressWasHoldRef.current = false;
    setPressPaused(true);

    holdTimerRef.current = setTimeout(() => {
      pressWasHoldRef.current = true;
    }, 220);
  };

  const handlePointerUp = () => {
    clearHoldTimer();
    setPressPaused(false);

    if (dragStartedRef.current) return;

    if (pressWasHoldRef.current) {
      pressWasHoldRef.current = false;
      return;
    }

    setManualPaused(true);
  };

  const handlePointerCancel = () => {
    clearHoldTimer();
    pressWasHoldRef.current = false;
    dragStartedRef.current = false;
    setPressPaused(false);
  };

  const handleDragStart = () => {
    clearHoldTimer();
    dragStartedRef.current = true;
    pressWasHoldRef.current = true;
    setPressPaused(true);
  };

  const handleDragEnd = (
    _: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) => {
    const threshold = Math.max(48, itemStep * 0.18);
    const shouldGoNext = info.offset.x < -threshold || info.velocity.x < -450;
    const shouldGoPrev = info.offset.x > threshold || info.velocity.x > 450;

    setAnimateSlide(true);

    if (shouldGoNext) {
      setSlideIndex((value) => value + 1);
    } else if (shouldGoPrev) {
      setSlideIndex((value) => value - 1);
    } else {
      setSlideIndex((value) => value);
    }

    setManualPaused(true);
    setPressPaused(false);
    clearHoldTimer();

    window.setTimeout(() => {
      dragStartedRef.current = false;
      pressWasHoldRef.current = false;
    }, 0);
  };

  return (
    <div className={className}>
      <div
        className="overflow-hidden pl-1 pr-0"
        onMouseEnter={() => setHoverPaused(true)}
        onMouseLeave={() => {
          setHoverPaused(false);
          handlePointerCancel();
        }}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
      >
        <motion.div
          ref={innerRef}
          drag={canLoop ? "x" : false}
          dragMomentum={false}
          dragElastic={0.12}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
          animate={{ x: targetX }}
          transition={
            animateSlide
              ? { duration: 0.55, ease: [0.22, 1, 0.36, 1] }
              : { duration: 0 }
          }
          onAnimationComplete={handleAnimationComplete}
          style={{
            display: "flex",
            alignItems: "stretch",
            gap: `${gap}px`,
            width: "max-content",
            cursor: canLoop ? "grab" : "default",
            touchAction: "pan-y",
          }}
          whileDrag={{ cursor: "grabbing" }}
        >
          {renderedItems.map((item, i) => (
            <div
              key={`item-${i}`}
              className="flex shrink-0 self-stretch [&>*]:h-full"
            >
              {item}
            </div>
          ))}
        </motion.div>
      </div>

      {showControls && count > 1 && (
        <div className="mt-4 flex items-center justify-center gap-3">
          {showControllerButton && (
            <button
              type="button"
              onClick={() => setManualPaused((value) => !value)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-marrom-rosado/40 text-marrom-chocolate transition-colors duration-200 hover:bg-rosa-terroso/20"
              aria-label={
                paused ? "Reproduzir carrossel" : "Pausar carrossel"
              }
              aria-pressed={paused}
            >
              {paused ? (
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 16 16"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M5 3.5v9l7-4.5-7-4.5z" />
                </svg>
              ) : (
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 16 16"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M4 3h2.5v10H4V3zm5.5 0H12v10H9.5V3z" />
                </svg>
              )}
            </button>
          )}

          <div className="flex items-center gap-2">
            {items.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goTo(i)}
                className={[
                  "rounded-full transition-all duration-300",
                  i === activeIndex
                    ? "h-2 w-5 bg-marrom-rosado"
                    : "h-2 w-2 bg-marrom-rosado/30",
                ].join(" ")}
                aria-label={`Ir para o slide ${i + 1}`}
                aria-current={i === activeIndex ? "true" : undefined}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
