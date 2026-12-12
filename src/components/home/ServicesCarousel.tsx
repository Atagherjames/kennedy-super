"use client";

import Image from "next/image";
import { ActionLink } from "@/components/ui/ActionLink";
import { EmblaCarousel } from "@/components/ui/EmblaCarousel";
import { SERVICES_SLIDES } from "@/data/home";
import type { ServiceCardData } from "@/types/home";

export function ServicesCarousel() {
  return (
    <section
      aria-label="Security services"
      className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8"
    >
      <EmblaCarousel<ServiceCardData>
        items={SERVICES_SLIDES}
        keyExtractor={(item) => item.id}
        containerClassName="-ml-4"
        slideClassName="pl-4 flex-[0_0_88%] sm:flex-[0_0_78%] lg:flex-[0_0_76%]"
        dotsPosition="below"
        dotsVariant="dark"
        renderItem={(service) => (
          <div className="relative h-[380px] w-full overflow-hidden rounded-lg sm:h-[440px]">
            <Image
              src={service.image}
              alt={service.title}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/35" />

            {/* Top Category Label */}
            <div className="absolute left-6 top-6">
              <span className="text-xs font-medium text-white/90">
                {service.category}
              </span>
            </div>

            {/* Bottom Content Overlay */}
            <div className="absolute bottom-7 left-6 right-6 max-w-xl">
              <h2 className="text-2xl font-bold text-white sm:text-3xl">
                {service.title}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-white/85 sm:text-sm">
                {service.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {service.actions.map((action) => (
                  <ActionLink key={action.label} {...action} />
                ))}
              </div>
            </div>
          </div>
        )}
      />
    </section>
  );
}
