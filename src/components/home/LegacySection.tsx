"use client";

import { useState } from "react";
import Image from "next/image";
import { ActionLink } from "@/components/ui/ActionLink";
import { LEGACY_DATA } from "@/data/home";

const HEADING_GRADIENT_STYLE = {
  backgroundImage: "var(--legacy-heading-gradient)",
};

export function LegacySection() {
  const [videoFailed, setVideoFailed] = useState(false);

  return (
    <section className="mx-auto w-full max-w-[1440px] px-3 py-6 sm:px-5 lg:px-6">
      <div className="grid grid-cols-1 overflow-hidden rounded-lg bg-legacy-card-bg lg:grid-cols-12">
        {/* Heading & Subtitle (top on mobile, top-left on desktop) */}
        <div className="order-1 p-6 pb-5 sm:p-10 sm:pb-6 lg:col-span-5 lg:row-start-1">
          <h1 className="text-2xl font-bold leading-snug tracking-tight text-slate-900 sm:text-3xl">
            {LEGACY_DATA.headingPrefix}{" "}
            <span
              style={HEADING_GRADIENT_STYLE}
              className="bg-clip-text text-transparent"
            >
              {LEGACY_DATA.headingHighlight1}
            </span>
            ,
            <br />
            {LEGACY_DATA.headingMiddle}{" "}
            <span
              style={HEADING_GRADIENT_STYLE}
              className="bg-clip-text text-transparent"
            >
              {LEGACY_DATA.headingHighlight2}
            </span>
          </h1>
          <p className="mt-2.5 text-xs text-slate-600 sm:text-sm">
            {LEGACY_DATA.subtitle}
          </p>
        </div>

        {/* Right Video with Fallback Background Image (middle on mobile, right on desktop) */}
        <div className="relative order-2 min-h-[260px] lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:min-h-[360px]">
          <Image
            src={LEGACY_DATA.image}
            alt={LEGACY_DATA.imageAlt}
            fill
            quality={95}
            className="object-cover"
          />
          {LEGACY_DATA.video && !videoFailed && (
            <video
              autoPlay
              loop
              muted
              playsInline
              poster={LEGACY_DATA.image}
              onError={() => setVideoFailed(true)}
              className="absolute inset-0 z-10 h-full w-full object-cover"
            >
              <source src={LEGACY_DATA.video} type="video/mp4" />
            </video>
          )}
        </div>

        {/* Stats & Actions (bottom on mobile, bottom-left on desktop) */}
        <div className="order-3 flex flex-col justify-between p-6 pt-5 sm:p-10 sm:pt-0 lg:col-span-5 lg:col-start-1 lg:row-start-2">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6">
            {LEGACY_DATA.stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-xl font-bold text-slate-900 sm:text-2xl">
                  {stat.value}
                </p>
                <p className="mt-0.5 text-[11px] text-slate-500">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:flex sm:flex-wrap">
            {LEGACY_DATA.actions.map((action) => (
              <ActionLink key={action.label} {...action} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
