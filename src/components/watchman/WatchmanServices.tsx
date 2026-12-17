import Image from "next/image";
import { WATCHMAN_SERVICES_DATA } from "@/data/watchman";

export function WatchmanServices() {
    return (
        <section className="relative w-full overflow-hidden bg-white pt-14 pb-24 sm:py-20 lg:py-24">
            <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:px-16">
                {/* Left Services List */}
                <div className="lg:col-span-6">
                    <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                        {WATCHMAN_SERVICES_DATA.heading}
                    </h2>

                    <ul className="mt-6 space-y-2.5 text-sm text-slate-700 sm:text-base">
                        {WATCHMAN_SERVICES_DATA.services.map((service) => (
                            <li key={service} className="flex items-center gap-3">
                                <span className="h-2 w-2 shrink-0 rounded-full bg-slate-800" />
                                <span>{service}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Right Pill-Shaped Image + Bottom-Right Translucent #0A3FFF Circle */}
                <div className="flex justify-center lg:col-span-6 lg:justify-end">
                    <div className="relative">
                        {/* Stadium Pill Image (Locked in place) */}
                        <div className="relative z-10 h-[230px] w-[320px] overflow-hidden rounded-[999px] shadow-sm sm:h-[260px] sm:w-[400px]">
                            <Image
                                src={WATCHMAN_SERVICES_DATA.imageSrc}
                                alt={WATCHMAN_SERVICES_DATA.imageAlt}
                                fill
                                className="object-cover object-[center_25%]"
                            />
                        </div>

                        {/* Smaller Translucent #0A3FFF Circle Pushed Further Down */}
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute -right-3 -bottom-16 z-20 h-[155px] w-[155px] rounded-full bg-[#0A3FFF]/50 sm:-right-4 sm:-bottom-20 sm:h-[180px] sm:w-[180px]"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}