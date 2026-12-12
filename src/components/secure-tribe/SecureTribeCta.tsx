import Image from "next/image";
import Link from "next/link";
import { SECURE_TRIBE_CTA_DATA } from "@/data/secureTribe";

export function SecureTribeCta() {
    return (
        <section className="relative flex min-h-[380px] w-full items-center overflow-hidden bg-slate-950 py-20 sm:min-h-[430px] sm:py-24">
            {/* Background Surveillance Camera Image */}
            <Image
                src={SECURE_TRIBE_CTA_DATA.bgImageSrc}
                alt=""
                fill
                className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/65" />

            <div className="relative z-10 mx-auto max-w-4xl px-6 text-center sm:px-10">
                <h2 className="text-2xl leading-snug font-bold tracking-wide text-white uppercase sm:text-3xl lg:text-[34px]">
                    <span className="block">{SECURE_TRIBE_CTA_DATA.headingLine1}</span>
                    <span className="block">{SECURE_TRIBE_CTA_DATA.headingLine2}</span>
                </h2>

                <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
                    {SECURE_TRIBE_CTA_DATA.description}
                </p>

                <div className="mt-8">
                    <Link
                        href={SECURE_TRIBE_CTA_DATA.ctaHref}
                        className="inline-flex items-center justify-center rounded-md bg-[#2E6FF2] px-7 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#1F5CD8] sm:text-sm"
                    >
                        {SECURE_TRIBE_CTA_DATA.ctaLabel}
                    </Link>
                </div>
            </div>
        </section>
    );
}