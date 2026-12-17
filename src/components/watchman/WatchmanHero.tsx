import Image from "next/image";
import Link from "next/link";
import { WATCHMAN_HERO_DATA } from "@/data/watchman";

export function WatchmanHero() {
    return (
        <section className="relative flex min-h-[460px] w-full items-center justify-center overflow-hidden bg-slate-900 py-16 sm:min-h-[580px] sm:items-end sm:py-0 sm:pb-24 lg:min-h-[640px] lg:pb-28">
            {/* Background Image */}
            <Image
                src={WATCHMAN_HERO_DATA.bgImageSrc}
                alt="Maximum Watchman security officers"
                fill
                priority
                className="object-cover object-[center_20%]"
            />

            {/* Bottom Gradient Overlay so Faces Stay Clear & Text Remains Crisp */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />

            {/* Lower-Third Content */}
            <div className="relative z-10 mx-auto max-w-4xl px-6 text-center sm:px-10">
                <h1 className="text-2xl leading-[1.25] font-bold tracking-wide text-white uppercase sm:text-4xl lg:text-[42px]">
                    <span className="block">{WATCHMAN_HERO_DATA.titleLine1}</span>
                    <span className="block">{WATCHMAN_HERO_DATA.titleLine2}</span>
                </h1>

                <p className="mt-3 text-sm font-medium text-slate-100 sm:text-base lg:text-lg">
                    {WATCHMAN_HERO_DATA.subtitle}
                </p>

                <div className="mt-6">
                    <Link
                        href={WATCHMAN_HERO_DATA.ctaHref}
                        className="inline-flex items-center justify-center rounded-md bg-[var(--color-azure-56,#3E6AE1)] px-7 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#3258C4] sm:text-sm"
                    >
                        {WATCHMAN_HERO_DATA.ctaLabel}
                    </Link>
                </div>
            </div>
        </section>
    );
}