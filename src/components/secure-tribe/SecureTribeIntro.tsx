import Image from "next/image";
import { SECURE_TRIBE_INTRO_DATA } from "@/data/secureTribe";

export function SecureTribeIntro() {
    return (
        <section className="relative flex min-h-[calc(100vh-4rem)] w-full items-center overflow-hidden bg-slate-900 py-16 sm:py-20 lg:py-24">
            {/* Background Image */}
            <Image
                src={SECURE_TRIBE_INTRO_DATA.bgImageSrc}
                alt=""
                fill
                className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/50" />

            {/* Content Grid */}
            <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-12 items-center gap-4 px-5 sm:gap-10 sm:px-10 lg:px-16">
                {/* Left Copy */}
                <div className="col-span-7">
                    <h2 className="text-lg leading-tight font-bold text-white sm:text-3xl lg:text-4xl">
                        <span className="block">{SECURE_TRIBE_INTRO_DATA.headingLine1}</span>
                        <span className="block">{SECURE_TRIBE_INTRO_DATA.headingLine2}</span>
                    </h2>

                    <p className="mt-4 max-w-xl text-xs leading-relaxed text-slate-100 sm:mt-6 sm:text-base">
                        {SECURE_TRIBE_INTRO_DATA.paragraph1}
                    </p>

                    <p className="mt-3 max-w-xl text-xs leading-relaxed text-slate-100 sm:mt-5 sm:text-base">
                        {SECURE_TRIBE_INTRO_DATA.paragraph2}
                    </p>
                </div>

                {/* Right Feature Frame */}
                <div className="col-span-5 flex justify-end">
                    <div className="relative h-[220px] w-full max-w-[170px] overflow-hidden rounded-2xl border border-white/15 bg-white/10 shadow-xl backdrop-blur-sm sm:h-[360px] sm:max-w-[300px]">
                        <Image
                            src={SECURE_TRIBE_INTRO_DATA.featureImageSrc}
                            alt={SECURE_TRIBE_INTRO_DATA.featureImageAlt}
                            fill
                            className="object-cover"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}