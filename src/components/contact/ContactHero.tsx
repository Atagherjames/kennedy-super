import Image from "next/image";
import { CONTACT_HERO_DATA } from "@/data/contact";

interface ContactHeroProps {
    isConsultation?: boolean;
}

export function ContactHero({ isConsultation = false }: ContactHeroProps) {
    const title = isConsultation ? "Book a Consultation" : CONTACT_HERO_DATA.title;
    const subtitle = isConsultation
        ? "Schedule a session with our team to discuss your security needs."
        : CONTACT_HERO_DATA.subtitle;

    return (
        <section className="relative w-full bg-white">
            <div className="relative h-[400px] w-full overflow-hidden rounded-b-[28px] sm:h-[460px] lg:h-[520px]">
                <Image
                    src={CONTACT_HERO_DATA.imageSrc}
                    alt={CONTACT_HERO_DATA.imageAlt}
                    fill
                    priority
                    className="object-cover object-[center_15%]"
                />

                {/* Subtle overlay for text contrast */}
                <div className="absolute inset-0 bg-white/10" />

                {/* Centered Heading & Subtitle */}
                <div className="relative z-10 flex flex-col items-center px-4 pt-12 text-center sm:pt-16 lg:pt-20">
                    <h1 className="text-3xl font-bold tracking-tight text-[#011C2A] sm:text-4xl lg:text-[42px]">
                        {title}
                    </h1>
                    <p className="mt-2.5 max-w-md text-sm font-medium text-[#171A20]/85 sm:text-base">
                        {subtitle}
                    </p>
                </div>

                {/* Bottom White S-Curve Cutout */}
                <svg
                    viewBox="0 0 1440 240"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute -bottom-px left-0 z-10 h-28 w-full sm:h-40 lg:h-52"
                >
                    <path
                        d="M0 240H1440V215C1340 242 1210 238 1060 155C880 55 740 0 580 0C410 0 280 85 150 185C85 235 35 242 0 240Z"
                        fill="#FFFFFF"
                    />
                </svg>
            </div>
        </section>
    );
}