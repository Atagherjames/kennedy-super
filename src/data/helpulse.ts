import type { HelpulseHeroData } from "@/types/helpulse";

export const HELPULSE_HERO_DATA: HelpulseHeroData = {
    videoSrc: "/videos/help-pulse.mp4",
    posterSrc: "/images/pulse.png",
    googlePlayHref: "#",
    appStoreHref: "#",
    slides: [
        {
            id: "hero",
            align: "left",
            titleLines: [
                "HELPULSE SAFETY IN",
                "YOUR HANDS.",
                "NEVER FACE IT ALONE.",
            ],
        },
        {
            id: "three-areas",
            align: "center",
            heading: "Helpulse protects across three areas:",
            bullets: [
                {
                    label: "YOUR",
                    text: "SOS and live-location safety tools.",
                },
                {
                    label: "YOUR DEVICE",
                    text: "Anti-theft and device-protection capabilities.",
                },
                {
                    label: "YOUR COMMUNITY",
                    text: "Location-relevant information, awareness and connection.",
                },
            ],
        },
        {
            id: "connected",
            align: "center",
            heading: "Your safety. Your community. Connected.",
        },
        {
            id: "tagline",
            align: "center",
            heading: "Helpulse",
            subtitle: "From Threat to help - in Seconds",
        },
    ],
};