import type {
    AboutFounderData,
    AboutHeroData,
    AboutPillarsData,
    AboutStoryData,
} from "@/types/about";

export const ABOUT_HERO_DATA: AboutHeroData = {
    bgImageSrc: "/images/about-hero.png",
    title: "ABOUT KENNEDY GROUP",
    subtitleUpper: "PROTECTING PEOPLE. ENABLING PROGRESS.",
    subtitleLower: "Security makes progress possible.",
};

export const ABOUT_STORY_DATA: AboutStoryData = {
    imageSrc: "/images/about-security.png",
    imageAlt: "Kennedy Group security officer",
    headingLine1: "Security makes progress",
    headingLine2: "Possible.",
    paragraphs: [
        "Kennedy Group brings together decades of business experience, professional security services, architecture and modern technology to protect people, strengthen spaces and create safer communities.",
        "Our journey began in 1991 with consultancy and international business. Over time, we expanded into safety equipment, professional security services, monitoring, security architecture and personal safety technology.",
        "Today, these capabilities come together through Maximum Watchman, SecureTribe and Helpulse.",
    ],
    highlightsLabel: "HIGHLIGHTS",
    highlights: [
        "Protect lives and property",
        "Secure homes, businesses, and communities",
        "Improve situational awareness",
        "Anticipate and prevent security threats",
    ],
    ctaLabel: "Deploy Security Personnel",
    ctaHref: "/contact",
};

export const ABOUT_FOUNDER_DATA: AboutFounderData = {
    eyebrow: "Our Founder",
    name: "Dr. Kennedy Amadi",
    role: "Chairman & Founder",
    paragraphs: [
        "With over three decades of experience in international business and security, Dr. Kennedy Amadi has guided the Kennedy business through different stages of development and expansion.",
        "His vision continues to shape the Group's approach to security, innovation and institutional growth.",
    ],
    ctaLabel: "VIEW FOUNDERS PROFILE",
    ctaHref: "/contact",
    portraitSrc: "/images/kennedy.png",
    portraitAlt: "Dr. Kennedy Amadi - Chairman & Founder",
};

export const ABOUT_PILLARS_DATA: AboutPillarsData = {
    eyebrow: "What Drives Us",
    headingBold: "DETER CRIME.",
    headingRegular: "REDUCE VULNERABILITY",
    tabs: [
        {
            id: "mission",
            label: "Our Mission",
            description:
                "To bring together professional security services, security architecture, intelligent technology and community awareness to make people and their communities safer.",
            graphicSrc: "/images/mission.png",
            graphicAlt: "Our Mission target illustration",
        },
        {
            id: "vision",
            label: "Our Vision",
            description:
                "To become the foremost integrated security and safety ecosystem across Africa—combining human discipline, resilient architecture, and real-time intelligence.",
            graphicSrc: "/images/mission.png",
            graphicAlt: "Our Vision illustration",
        },
        {
            id: "values",
            label: "Our Core Values",
            description:
                "Integrity, vigilance, innovation, and accountability guide every officer we deploy, every structure we fortify, and every life we help protect.",
            graphicSrc: "/images/mission.png",
            graphicAlt: "Our Core Values illustration",
        },
    ],
};