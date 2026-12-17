import { HELPULSE_HERO_DATA } from "@/data/helpulse";
import { StoreBadges } from "@/components/ui/StoreBadges";

export function HelpulseHero() {
    return (
        <section className="relative flex min-h-[600px] w-full flex-1 items-center overflow-hidden bg-slate-900 sm:min-h-[680px]">
            {/* Looping Background Video with Static Poster Fallback */}
            <video
                autoPlay
                loop
                muted
                playsInline
                poster={HELPULSE_HERO_DATA.posterSrc}
                className="absolute inset-0 h-full w-full object-cover object-[72%_20%] sm:object-[65%_20%]"
            >
                <source src={HELPULSE_HERO_DATA.videoSrc} type="video/mp4" />
            </video>

            {/* Subtle Left Vignette for Crisp White Text Readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/35 via-black/15 to-transparent" />

            {/* Left-Aligned Foreground Content */}
            <div className="relative z-10 mx-auto flex h-full w-full max-w-7xl items-center px-6 sm:px-10 lg:px-16">
                <div className="max-w-xl">
                    <h1 className="text-2xl leading-[1.2] font-bold tracking-wide text-white uppercase sm:text-4xl lg:text-[42px]">
                        <span className="block">{HELPULSE_HERO_DATA.titleLine1}</span>
                        <span className="block">{HELPULSE_HERO_DATA.titleLine2}</span>
                        <span className="block">{HELPULSE_HERO_DATA.titleLine3}</span>
                    </h1>

                    {/* Google Play & Apple Store Badges */}
                    <div className="mt-8">
                        <StoreBadges
                            size="lg"
                            googlePlayHref={HELPULSE_HERO_DATA.googlePlayHref}
                            appStoreHref={HELPULSE_HERO_DATA.appStoreHref}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}