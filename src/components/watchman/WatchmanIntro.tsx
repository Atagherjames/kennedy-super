import Image from "next/image";
import Link from "next/link";
import { WATCHMAN_INTRO_DATA } from "@/data/watchman";

export function WatchmanIntro() {
    return (
        <section className="flex min-h-[calc(100vh-4rem)] w-full items-center bg-[#F3F4F6] py-16 sm:py-20 lg:py-24">
            <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:px-16">
                {/* Left Pre-Cutout PNG Image */}
                <div className="flex justify-center lg:col-span-5">
                    <div className="relative h-[300px] w-[320px] sm:h-[340px] sm:w-[360px]">
                        <Image
                            src={WATCHMAN_INTRO_DATA.imageSrc}
                            alt={WATCHMAN_INTRO_DATA.imageAlt}
                            fill
                            className="object-contain"
                        />
                    </div>
                </div>

                {/* Right Copy */}
                <div className="lg:col-span-7">
                    <h2 className="text-2xl leading-snug font-bold text-slate-900 sm:text-3xl lg:text-[34px]">
                        <span className="block">{WATCHMAN_INTRO_DATA.headingLine1}</span>
                        <span className="block">{WATCHMAN_INTRO_DATA.headingLine2}</span>
                        <span className="block">{WATCHMAN_INTRO_DATA.headingLine3}</span>
                    </h2>

                    <div className="mt-5 max-w-xl space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                        {WATCHMAN_INTRO_DATA.paragraphs.map((text, idx) => (
                            <p key={idx}>{text}</p>
                        ))}
                    </div>

                    <div className="mt-7">
                        <Link
                            href={WATCHMAN_INTRO_DATA.ctaHref}
                            className="inline-flex items-center justify-center rounded-md bg-[var(--color-azure-56,#3E6AE1)] px-6 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#3258C4] sm:text-sm"
                        >
                            {WATCHMAN_INTRO_DATA.ctaLabel}
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}