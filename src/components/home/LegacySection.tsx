import Image from "next/image";
import { ActionLink } from "@/components/ui/ActionLink";
import { LEGACY_DATA } from "@/data/home";

export function LegacySection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 overflow-hidden rounded-lg bg-[#f3f5f8] lg:grid-cols-12">
        {/* Left Content */}
        <div className="flex flex-col justify-between p-8 sm:p-10 lg:col-span-5">
          <div>
            <h1 className="text-2xl font-bold leading-snug tracking-tight text-slate-900 sm:text-3xl">
              {LEGACY_DATA.headingPrefix}{" "}
              <span className="text-[#3b76f6]">
                {LEGACY_DATA.headingHighlight1}
              </span>
              ,
              <br />
              {LEGACY_DATA.headingMiddle}{" "}
              <span className="text-[#3b76f6]">
                {LEGACY_DATA.headingHighlight2}
              </span>
            </h1>
            <p className="mt-2.5 text-xs text-slate-600 sm:text-sm">
              {LEGACY_DATA.subtitle}
            </p>

            {/* Stats */}
            <div className="mt-8 grid grid-cols-2 gap-6">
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
          </div>

          {/* Actions */}
          <div className="mt-8 flex flex-wrap gap-3">
            {LEGACY_DATA.actions.map((action) => (
              <ActionLink key={action.label} {...action} />
            ))}
          </div>
        </div>

        {/* Right Image */}
        <div className="relative min-h-[260px] lg:col-span-7 lg:min-h-[340px]">
          <Image
            src={LEGACY_DATA.image}
            alt={LEGACY_DATA.imageAlt}
            fill
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
