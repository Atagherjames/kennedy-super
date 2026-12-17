import Image from "next/image";
import Link from "next/link";
import { ABOUT_FOUNDER_DATA } from "@/data/about";

export function AboutFounder() {
    return (
        <section className="w-full bg-white py-6 sm:py-10">
            <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
                <div className="grid grid-cols-1 items-center gap-6 rounded-xl bg-[#030A17] px-6 py-8 text-white sm:gap-10 sm:px-12 sm:py-14 lg:grid-cols-12 lg:px-16">
                    {/* Eyebrow & Name (above portrait on mobile, top-left on desktop) */}
                    <div className="order-1 lg:col-span-7 lg:col-start-1 lg:row-start-1">
                        <p className="text-xs font-medium text-slate-300 sm:text-sm">
                            {ABOUT_FOUNDER_DATA.eyebrow}
                        </p>

                        <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl lg:text-[36px]">
                            {ABOUT_FOUNDER_DATA.name}
                        </h2>
                    </div>

                    {/* Portrait Image (middle on mobile, right on desktop) */}
                    <div className="order-2 flex justify-center lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:justify-end">
                        <div className="relative h-[320px] w-full max-w-[330px] overflow-hidden rounded-lg sm:h-[360px]">
                            <Image
                                src={ABOUT_FOUNDER_DATA.portraitSrc}
                                alt={ABOUT_FOUNDER_DATA.portraitAlt}
                                fill
                                className="object-cover object-top"
                            />
                        </div>
                    </div>

                    {/* Role, Bio & CTA (below portrait on mobile, bottom-left on desktop) */}
                    <div className="order-3 lg:col-span-7 lg:col-start-1 lg:row-start-2">
                        <p className="text-xs font-semibold text-slate-200 sm:text-sm">
                            {ABOUT_FOUNDER_DATA.role}
                        </p>

                        <div className="mt-4 max-w-xl space-y-4 text-xs leading-relaxed text-slate-300 sm:text-sm">
                            {ABOUT_FOUNDER_DATA.paragraphs.map((text, idx) => (
                                <p key={idx}>{text}</p>
                            ))}
                        </div>

                        <div className="mt-7 sm:mt-8">
                            <Link
                                href={ABOUT_FOUNDER_DATA.ctaHref}
                                className="inline-flex items-center justify-center rounded-full bg-[#0A3FFF] px-6 py-2.5 text-[11px] font-semibold tracking-wider text-white uppercase transition-colors hover:bg-[#0832CC] sm:text-xs"
                            >
                                {ABOUT_FOUNDER_DATA.ctaLabel}
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}