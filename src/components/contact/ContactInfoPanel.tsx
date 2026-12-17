import { PhoneCall, Mail, MapPin } from "lucide-react";
import type {
    ContactInfoData,
    ContactIconType,
    SocialPlatform,
} from "@/types/contact";

interface ContactInfoPanelProps {
    data: ContactInfoData;
}

function DetailIcon({ type }: { type: ContactIconType }) {
    switch (type) {
        case "phone":
            return <PhoneCall className="h-5 w-5 shrink-0 text-white" />;
        case "mail":
            return <Mail className="h-5 w-5 shrink-0 text-white" />;
        case "location":
            return <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-white" />;
    }
}

function SocialBadge({ platform }: { platform: SocialPlatform }) {
    if (platform === "twitter") {
        return (
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F6AF03] text-white transition-transform hover:scale-105">
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                    <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z" />
                </svg>
            </span>
        );
    }

    if (platform === "instagram") {
        return (
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#011C2A] transition-transform hover:scale-105">
                <svg
                    className="h-4 w-4 stroke-current"
                    fill="none"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
            </span>
        );
    }

    return (
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F6AF03] text-white transition-transform hover:scale-105">
            <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                <path d="M19.27 5.33C17.94 4.71 16.5 4.26 15 4a.09.09 0 0 0-.07.03c-.18.33-.39.76-.53 1.09a16.09 16.09 0 0 0-4.8 0c-.14-.34-.35-.76-.54-1.09-.01-.02-.04-.03-.07-.03-1.5.26-2.93.71-4.27 1.33-.01 0-.02.01-.03.02-2.72 4.07-3.47 8.03-3.1 11.95 0 .02.01.04.03.05 1.8 1.32 3.53 2.12 5.24 2.65.03.01.06 0 .07-.02.4-.55.76-1.13 1.07-1.74.02-.04 0-.08-.04-.09-.57-.22-1.11-.48-1.64-.78-.04-.02-.04-.08-.01-.11.11-.08.22-.17.33-.25.02-.02.05-.02.07-.01 3.44 1.57 7.15 1.57 10.55 0 .02-.01.05-.01.07.01.11.09.22.17.33.26.04.03.04.09-.01.11-.52.31-1.07.56-1.64.78-.04.01-.05.06-.04.09.32.61.68 1.19 1.07 1.74.03.01.06.02.09.01 1.72-.53 3.45-1.33 5.25-2.65.02-.01.03-.03.03-.05.44-4.53-.73-8.46-3.1-11.95-.01-.01-.02-.02-.04-.02zM8.52 14.91c-1.03 0-1.89-.95-1.89-2.12s.84-2.12 1.89-2.12c1.06 0 1.9.96 1.89 2.12 0 1.17-.84 2.12-1.89 2.12zm6.97 0c-1.03 0-1.89-.95-1.89-2.12s.84-2.12 1.89-2.12c1.06 0 1.9.96 1.89 2.12 0 1.17-.83 2.12-1.89 2.12z" />
            </svg>
        </span>
    );
}

export function ContactInfoPanel({ data }: ContactInfoPanelProps) {
    return (
        <div className="relative order-2 flex flex-col justify-between overflow-hidden rounded-xl bg-[#011C2A] p-7 text-white sm:p-10 lg:order-1 lg:col-span-5">
            {/* Translucent Decorative Circles */}
            <div className="pointer-events-none absolute -top-12 -left-12 h-56 w-56 rounded-full bg-white/10" />
            <div className="pointer-events-none absolute -right-10 -bottom-12 h-44 w-44 rounded-full bg-white/10" />

            {/* Top Heading & Details */}
            <div className="relative z-10">
                <div className="hidden lg:block">
                    <h2 className="text-2xl font-bold tracking-tight sm:text-[28px]">
                        {data.heading}
                    </h2>
                    <p className="mt-2 text-sm text-slate-300 sm:text-base">
                        {data.subheading}
                    </p>
                </div>

                <ul className="space-y-7 lg:mt-16 lg:space-y-8">
                    {data.details.map((item) => (
                        <li key={item.id} className="flex items-start gap-4 text-sm">
                            <DetailIcon type={item.icon} />
                            {item.href ? (
                                <a
                                    href={item.href}
                                    className="leading-relaxed text-slate-100 transition-colors hover:text-[#F6AF03]"
                                >
                                    {item.label}
                                </a>
                            ) : (
                                <span className="max-w-[260px] leading-relaxed text-slate-100">
                                    {item.label}
                                </span>
                            )}
                        </li>
                    ))}
                </ul>
            </div>

            {/* Bottom Social Icons */}
            <div className="relative z-10 mt-12 flex items-center justify-center gap-5 pt-6 sm:mt-20 lg:justify-start">
                {data.socials.map((social) => (
                    <a
                        key={social.id}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.ariaLabel}
                    >
                        <SocialBadge platform={social.platform} />
                    </a>
                ))}
            </div>
        </div>
    );
}