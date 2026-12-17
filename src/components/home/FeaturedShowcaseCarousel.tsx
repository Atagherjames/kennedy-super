"use client";

import Image from "next/image";
import { ActionLink } from "@/components/ui/ActionLink";
import { EmblaCarousel } from "@/components/ui/EmblaCarousel";
import { StoreBadges } from "@/components/ui/StoreBadges";
import { FEATURED_SLIDES } from "@/data/home";
import type { FeaturedSlideData } from "@/types/home";

export function FeaturedShowcaseCarousel() {
  return (
    <section
      aria-label="Featured solutions"
      className="mx-auto w-full max-w-[1440px] px-3 pb-16 pt-4 sm:px-5 lg:px-6"
    >
      <EmblaCarousel<FeaturedSlideData>
        items={FEATURED_SLIDES}
        keyExtractor={(item) => item.id}
        containerClassName="-ml-4"
        slideClassName="pl-4 flex-[0_0_90%] sm:flex-[0_0_82%] lg:flex-[0_0_78%]"
        dotsPosition="below"
        dotsVariant="dark"
        autoPlay
        renderItem={(slide) => (
          <div className="relative h-[380px] w-full overflow-hidden rounded-lg sm:h-[440px]">
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              quality={100}
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/25" />

            <div className="absolute bottom-7 left-6 right-6 max-w-xl">
              <h2 className="text-xl font-bold uppercase tracking-tight text-white sm:text-2xl">
                {slide.title}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-white/85 sm:text-sm">
                {slide.description}
              </p>

              <div className="mt-4">
                {slide.showStoreBadges && <StoreBadges size="md" />}
                {slide.action && <ActionLink {...slide.action} />}
              </div>
            </div>
          </div>
        )}
      />
    </section>
  );
}
