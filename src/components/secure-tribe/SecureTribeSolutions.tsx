import Image from "next/image";
import { SECURE_TRIBE_SOLUTIONS_DATA } from "@/data/secureTribe";

export function SecureTribeSolutions() {
    return (
        <section className="relative flex min-h-[calc(100vh-4rem)] w-full items-center overflow-hidden bg-[#060919] py-20 sm:py-24 lg:py-28">
            {/* Dark Wave Background */}
            <Image
                src={SECURE_TRIBE_SOLUTIONS_DATA.bgImageSrc}
                alt=""
                fill
                className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-[#050816]/45" />

            <div className="relative z-10 mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-16">
                <h2 className="max-w-2xl text-2xl leading-snug font-bold text-white sm:text-3xl lg:text-[32px]">
                    <span className="block">
                        {SECURE_TRIBE_SOLUTIONS_DATA.headingLine1}
                    </span>
                    <span className="block">
                        {SECURE_TRIBE_SOLUTIONS_DATA.headingLine2}
                    </span>
                </h2>

                <div className="mt-8 grid max-w-2xl grid-cols-2 gap-x-6 gap-y-2.5 sm:gap-x-12">
                    <ul className="space-y-2.5 text-sm text-slate-100 sm:text-base">
                        {SECURE_TRIBE_SOLUTIONS_DATA.leftColumn.map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white" />
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>

                    <ul className="space-y-2.5 text-sm text-slate-100 sm:text-base">
                        {SECURE_TRIBE_SOLUTIONS_DATA.rightColumn.map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white" />
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}