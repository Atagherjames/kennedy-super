import Link from "next/link";
import { SECURE_TRIBE_HERO_DATA } from "@/data/secureTribe";

export function SecureTribeHero() {
    return (
        <section className="relative flex min-h-[520px] w-full items-center overflow-hidden bg-slate-900 sm:min-h-[580px] lg:min-h-[640px]">
            {/* Looping Background Video with Static Poster Fallback */}
            <video
                autoPlay
                loop
                muted
                playsInline
                poster={SECURE_TRIBE_HERO_DATA.posterSrc}
                className="absolute inset-0 h-full w-full object-cover object-center"
            >
                <source src={SECURE_TRIBE_HERO_DATA.videoSrc} type="video/mp4" />
            </video>

            {/* Left-Aligned Translucent Content Card */}
            <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-14 sm:px-10 lg:px-16">
                <div className="flex w-full max-w-[780px] flex-col justify-center gap-[10px] rounded-[40px] border border-white/30 bg-white/35 px-8 py-12 backdrop-blur-[2px] sm:px-12 lg:min-h-[403px] lg:px-16">
                    <h1 className="text-2xl leading-[1.25] font-bold tracking-wide text-slate-900 uppercase sm:text-3xl lg:text-[36px]">
                        <span className="block">{SECURE_TRIBE_HERO_DATA.titleLine1}</span>
                        <span className="block">{SECURE_TRIBE_HERO_DATA.titleLine2}</span>
                        <span className="block">{SECURE_TRIBE_HERO_DATA.titleLine3}</span>
                    </h1>

                    <p className="text-sm font-medium text-slate-800 sm:text-base">
                        {SECURE_TRIBE_HERO_DATA.subtitle}
                    </p>

                    <div className="mt-4">
                        <Link
                            href={SECURE_TRIBE_HERO_DATA.ctaHref}
                            className="inline-flex items-center justify-center rounded-md bg-[var(--color-azure-56,#3E6AE1)] px-6 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#3258C4] sm:text-sm"
                        >
                            {SECURE_TRIBE_HERO_DATA.ctaLabel}
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}