"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ActionLink } from "@/components/ui/ActionLink";
import { CarouselArrow, CarouselDots } from "@/components/ui/CarouselControls";
import { HERO_SLIDES } from "@/data/home";

const SLIDE_DURATION = 5500;
const EXIT_LEAD_TIME = 550;

export function HeroCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isExitingText, setIsExitingText] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const slide = HERO_SLIDES[currentIndex];
  const total = HERO_SLIDES.length;

  const isSecureTribe =
    slide.id.toLowerCase().includes("secure") ||
    slide.title?.toLowerCase().includes("secure");

  const goToSlide = useCallback(
    (index: number) => {
      setIsExitingText(false);
      setCurrentIndex((index + total) % total);
    },
    [total]
  );

  const goNext = useCallback(
    () => goToSlide(currentIndex + 1),
    [currentIndex, goToSlide]
  );

  const goPrev = useCallback(
    () => goToSlide(currentIndex - 1),
    [currentIndex, goToSlide]
  );

  useEffect(() => {
    if (isPaused || total <= 1) return;

    setIsExitingText(false);

    const exitTimer = isSecureTribe
      ? window.setTimeout(() => {
        setIsExitingText(true);
      }, SLIDE_DURATION - EXIT_LEAD_TIME)
      : undefined;

    const nextTimer = window.setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % total);
      setIsExitingText(false);
    }, SLIDE_DURATION);

    return () => {
      if (exitTimer) window.clearTimeout(exitTimer);
      window.clearTimeout(nextTimer);
    };
  }, [currentIndex, isPaused, isSecureTribe, total]);

  return (
    <section
      aria-label="Featured highlights"
      className="relative w-full overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
      onTouchEnd={() => setIsPaused(false)}
    >
      <div className="relative h-[380px] w-full sm:h-[420px] lg:h-[460px]">
        <AnimatePresence mode="sync">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              priority={currentIndex === 0}
              quality={95}
              className="object-cover object-[center_20%]"
            />

            <div
              className={`absolute inset-0 ${slide.title
                ? "bg-gradient-to-b from-black/45 via-black/25 to-black/35"
                : "bg-gradient-to-t from-black/35 via-transparent to-black/10"
                }`}
            />

            {(slide.title || slide.subtitle || slide.actions) && (
              <div className="relative z-10 mx-auto flex h-full max-w-2xl flex-col items-center justify-start px-5 pt-14 text-center sm:pt-16">
                {slide.title &&
                  (isSecureTribe ? (
                    <motion.h2
                      initial={{ opacity: 0, x: 0 }}
                      animate={
                        isExitingText
                          ? { opacity: 0, x: 80 }
                          : { opacity: 1, x: 0 }
                      }
                      transition={{ duration: 0.5, ease: "easeInOut" }}
                      className="text-3xl font-bold tracking-normal text-white drop-shadow-sm sm:text-5xl"
                    >
                      {slide.title}
                    </motion.h2>
                  ) : (
                    <h2 className="text-3xl font-bold tracking-normal text-white drop-shadow-sm sm:text-5xl">
                      {slide.title}
                    </h2>
                  ))}

                {slide.subtitle &&
                  (isSecureTribe ? (
                    <motion.p
                      initial={{ opacity: 0, x: 50 }}
                      animate={
                        isExitingText
                          ? { opacity: 0, x: -80 }
                          : { opacity: 1, x: 0 }
                      }
                      transition={{ duration: 0.5, ease: "easeInOut" }}
                      className="mt-3 max-w-xl text-sm font-medium text-white/95 drop-shadow-sm sm:text-base"
                    >
                      {slide.subtitle}
                    </motion.p>
                  ) : (
                    <p className="mt-3 max-w-xl text-sm font-medium text-white/95 drop-shadow-sm sm:text-base">
                      {slide.subtitle}
                    </p>
                  ))}

                {slide.actions &&
                  slide.actions.length > 0 &&
                  (isSecureTribe ? (
                    <motion.div
                      initial={{ opacity: 0, x: 0 }}
                      animate={
                        isExitingText
                          ? { opacity: 0, x: -80 }
                          : { opacity: 1, x: 0 }
                      }
                      transition={{ duration: 0.5, ease: "easeInOut" }}
                      className="mt-6 grid w-full max-w-sm grid-cols-2 gap-3 sm:flex sm:w-auto sm:max-w-none sm:flex-wrap sm:justify-center"
                    >
                      {slide.actions.map((action) => (
                        <ActionLink key={action.label} {...action} />
                      ))}
                    </motion.div>
                  ) : (
                    <div className="mt-6 grid w-full max-w-sm grid-cols-2 gap-3 sm:flex sm:w-auto sm:max-w-none sm:flex-wrap sm:justify-center">
                      {slide.actions.map((action) => (
                        <ActionLink key={action.label} {...action} />
                      ))}
                    </div>
                  ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <CarouselArrow
          direction="prev"
          onClick={goPrev}
          className="absolute left-4 top-1/2 z-20 -translate-y-1/2"
        />
        <CarouselArrow
          direction="next"
          onClick={goNext}
          className="absolute right-4 top-1/2 z-20 -translate-y-1/2"
        />

        <div className="absolute bottom-4 left-1/2 z-20 -translate-x-1/2">
          <CarouselDots
            count={total}
            selectedIndex={currentIndex}
            onSelect={goToSlide}
            variant="light"
          />
        </div>
      </div>
    </section>
  );
}