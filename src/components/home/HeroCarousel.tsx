"use client";

import Image from "next/image";
import { EmblaCarousel } from "@/components/ui/EmblaCarousel";
import { HERO_SLIDES } from "@/data/home";
import type { HeroSlide } from "@/types/home";

export function HeroCarousel() {
  return (
    <section aria-label="Featured highlights" className="w-full">
      <EmblaCarousel<HeroSlide>
        items={HERO_SLIDES}
        keyExtractor={(slide) => slide.id}
        dotsPosition="overlay"
        dotsVariant="light"
        renderItem={(slide) => (
          <div className="relative h-[320px] w-full sm:h-[420px] lg:h-[480px]">
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/10" />
          </div>
        )}
      />
    </section>
  );
}
