"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
import useEmblaCarousel from "embla-carousel-react";
import type { EmblaOptionsType } from "embla-carousel";
import { CarouselArrow, CarouselDots } from "./CarouselControls";

interface EmblaCarouselProps<T> {
  items: T[];
  renderItem: (item: T, index: number) => ReactNode;
  keyExtractor: (item: T) => string;
  options?: EmblaOptionsType;
  slideClassName?: string;
  containerClassName?: string;
  dotsPosition?: "overlay" | "below" | "none";
  dotsVariant?: "light" | "dark";
  arrowsClassName?: string;
  autoPlay?: boolean;
  autoPlayInterval?: number;
}

export function EmblaCarousel<T>({
  items,
  renderItem,
  keyExtractor,
  options,
  slideClassName = "flex-[0_0_100%]",
  containerClassName = "",
  dotsPosition = "below",
  dotsVariant = "dark",
  arrowsClassName = "",
  autoPlay = false,
  autoPlayInterval = 5000,
}: EmblaCarouselProps<T>) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    // loop: false,
    align: "start",
    ...options,
  });

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);
  const [isPaused, setIsPaused] = useState(false);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    setScrollSnaps(emblaApi.scrollSnapList());
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const scrollTo = useCallback(
    (index: number) => emblaApi?.scrollTo(index),
    [emblaApi]
  );

  useEffect(() => {
    if (!emblaApi || !autoPlay || isPaused || items.length <= 1) return;
    const timer = window.setInterval(() => {
      emblaApi.scrollNext();
    }, autoPlayInterval);
    return () => window.clearInterval(timer);
  }, [emblaApi, autoPlay, autoPlayInterval, isPaused, items.length, selectedIndex]);

  return (
    <div
      className="relative w-full"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
      onTouchEnd={() => setIsPaused(false)}
    >
      <div className="relative overflow-hidden" ref={emblaRef}>
        <div className={`flex ${containerClassName}`}>
          {items.map((item, index) => (
            <div key={keyExtractor(item)} className={`min-w-0 ${slideClassName}`}>
              {renderItem(item, index)}
            </div>
          ))}
        </div>

        <CarouselArrow
          direction="prev"
          onClick={scrollPrev}
          className={`absolute left-4 top-1/2 -translate-y-1/2 z-10 ${arrowsClassName}`}
        />
        <CarouselArrow
          direction="next"
          onClick={scrollNext}
          className={`absolute right-4 top-1/2 -translate-y-1/2 z-10 ${arrowsClassName}`}
        />

        {dotsPosition === "overlay" && (
          <CarouselDots
            count={scrollSnaps.length}
            selectedIndex={selectedIndex}
            onSelect={scrollTo}
            variant={dotsVariant}
            className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10"
          />
        )}
      </div>

      {dotsPosition === "below" && (
        <CarouselDots
          count={scrollSnaps.length}
          selectedIndex={selectedIndex}
          onSelect={scrollTo}
          variant={dotsVariant}
          className="mt-4"
        />
      )}
    </div>
  );
}
