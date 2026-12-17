import Image from "next/image";
import { WATCHMAN_PRESENCE_DATA } from "@/data/watchman";

export function WatchmanPresence() {
    return (
        <section className="w-full bg-[var(--color-azure-56,#3E6AE1)] py-16 text-white sm:py-20 lg:py-24">
            <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-6 px-6 sm:px-10 lg:flex-row lg:gap-8 lg:px-16">
                {/* Squircle Image + Triangle Accent (bottom on mobile, left on desktop) */}
                <div className="order-2 flex shrink-0 flex-col items-center gap-5 lg:order-1 lg:flex-row lg:gap-6">
                    {/* Mobile Downward #D9D9D9 Triangle Accent */}
                    <svg
                        width="38"
                        height="32"
                        viewBox="0 0 38 32"
                        fill="none"
                        aria-hidden="true"
                        className="shrink-0 lg:hidden"
                    >
                        <path d="M19 32L0 0H38L19 32Z" fill="#D9D9D9" />
                    </svg>

                    <div className="relative h-[240px] w-[240px] overflow-hidden rounded-[68px] shadow-md sm:h-[280px] sm:w-[280px] sm:rounded-[80px]">
                        <Image
                            src={WATCHMAN_PRESENCE_DATA.imageSrc}
                            alt={WATCHMAN_PRESENCE_DATA.imageAlt}
                            fill
                            className="object-cover object-[center_20%]"
                        />
                    </div>

                    {/* Desktop Left-Pointing #D9D9D9 Triangle Accent */}
                    <svg
                        width="48"
                        height="56"
                        viewBox="0 0 48 56"
                        fill="none"
                        aria-hidden="true"
                        className="hidden shrink-0 lg:block"
                    >
                        <path d="M0 28L48 0V56L0 28Z" fill="#D9D9D9" />
                    </svg>
                </div>

                {/* Heading & Copy (top on mobile, right on desktop) */}
                <div className="order-1 max-w-2xl text-center lg:order-2 lg:text-right">
                    <h2 className="text-2xl leading-snug font-bold tracking-wide uppercase sm:text-3xl lg:text-[32px]">
                        {WATCHMAN_PRESENCE_DATA.headingLine1}{" "}
                        {WATCHMAN_PRESENCE_DATA.headingLine2}
                    </h2>

                    <p className="mt-4 text-base leading-relaxed text-blue-50 sm:text-lg">
                        {WATCHMAN_PRESENCE_DATA.description}
                    </p>
                </div>
            </div>
        </section>
    );
}