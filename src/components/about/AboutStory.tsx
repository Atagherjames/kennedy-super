import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { ABOUT_STORY_DATA } from "@/data/about";

export function AboutStory() {
    return (
        <section className="w-full bg-white py-14 sm:py-20 lg:py-24">
            <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:px-16">
                {/* Left Security Officer Image */}
                <div className="flex justify-center lg:col-span-5">
                    <div className="relative h-[340px] w-full max-w-[290px] overflow-hidden rounded-2xl bg-white p-2 shadow-[0_10px_30px_rgba(15,23,42,0.08)] sm:h-[430px] sm:max-w-[360px] sm:bg-transparent sm:p-0 sm:shadow-none">
                        <Image
                            src={ABOUT_STORY_DATA.imageSrc}
                            alt={ABOUT_STORY_DATA.imageAlt}
                            fill
                            className="rounded-xl object-contain sm:rounded-none"
                        />
                    </div>
                </div>

                {/* Right Copy, Highlights & CTA */}
                <div className="lg:col-span-7">
                    <h2 className="text-2xl leading-tight font-bold text-slate-900 sm:text-3xl lg:text-[36px]">
                        <span className="block">{ABOUT_STORY_DATA.headingLine1}</span>
                        <span className="block">{ABOUT_STORY_DATA.headingLine2}</span>
                    </h2>

                    <div className="mt-5 max-w-2xl space-y-4 text-xs leading-relaxed text-slate-600 sm:text-sm">
                        {ABOUT_STORY_DATA.paragraphs.map((paragraph, idx) => (
                            <p key={idx}>{paragraph}</p>
                        ))}
                    </div>

                    {/* Highlights 2x2 Grid */}
                    <div className="mt-7">
                        <p className="text-xs font-bold tracking-wider text-slate-900 uppercase">
                            {ABOUT_STORY_DATA.highlightsLabel}
                        </p>

                        <ul className="mt-3.5 grid max-w-xl grid-cols-2 gap-x-4 gap-y-2.5 sm:gap-x-6">
                            {ABOUT_STORY_DATA.highlights.map((item) => (
                                <li
                                    key={item}
                                    className="flex items-center gap-2.5 text-xs font-medium text-slate-700 sm:text-sm"
                                >
                                    <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#0A3FFF] text-white">
                                        <Check className="h-2.5 w-2.5" strokeWidth={3} />
                                    </span>
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Pill CTA Button */}
                    <div className="mt-8">
                        <Link
                            href={ABOUT_STORY_DATA.ctaHref}
                            className="inline-flex items-center gap-2 rounded-full bg-[#0A3FFF] px-6 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#0832CC] sm:text-sm"
                        >
                            <span>{ABOUT_STORY_DATA.ctaLabel}</span>
                            <ArrowRight className="h-4 w-4" />
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}