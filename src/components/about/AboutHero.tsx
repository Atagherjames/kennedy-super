import Image from "next/image";
import { ABOUT_HERO_DATA } from "@/data/about";

export function AboutHero() {
    return (
        <section className="relative flex min-h-[260px] w-full items-center justify-center overflow-hidden bg-slate-200 pb-10 sm:min-h-[440px] sm:pb-14 lg:min-h-[540px]">
            {/* Background Image (Rendered as-is without overlay) */}
            <Image
                src={ABOUT_HERO_DATA.bgImageSrc}
                alt="Kennedy Group corporate lobby"
                fill
                priority
                className="object-cover object-[center_20%]"
            />

            {/* Outer Max-Width Wrapper (1351px) & Centered Text Container (901px x 232px) */}
            <div className="relative z-10 mx-auto flex w-full max-w-[1351px] justify-center px-4">
                <div className="flex min-h-[160px] w-full max-w-[901px] flex-col items-center justify-center px-4 py-8 text-center text-[#171A20] sm:min-h-[232px] sm:px-[32px] sm:pt-[48px] sm:pb-[32px]">
                    <h1 className="text-xl font-bold tracking-wide text-[#171A20] uppercase sm:text-4xl lg:text-[42px]">
                        {ABOUT_HERO_DATA.title}
                    </h1>

                    <p className="mt-2 font-[family-name:var(--font-ubuntu),'Ubuntu',sans-serif] text-xs leading-snug font-bold tracking-normal text-[#171A20] uppercase sm:mt-2.5 sm:text-[19.2px] sm:leading-[28px]">
                        {ABOUT_HERO_DATA.subtitleUpper}
                    </p>

                    <p className="mt-1 font-[family-name:var(--font-ubuntu),'Ubuntu',sans-serif] text-xs leading-snug font-bold tracking-normal text-[#171A20] sm:text-[19.2px] sm:leading-[28px]">
                        {ABOUT_HERO_DATA.subtitleLower}
                    </p>
                </div>
            </div>

            {/* Bottom White Wave Cutout */}
            <svg
                viewBox="0 0 1440 90"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 -bottom-px z-10 h-10 w-full sm:h-14 lg:h-[72px]"
            >
                <path
                    d="M0 45C240 95 480 0 720 0C960 0 1200 95 1440 45V90H0V45Z"
                    fill="#FFFFFF"
                />
            </svg>
        </section>
    );
}