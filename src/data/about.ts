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
    tabs: [
        {
            id: "mission",
            label: "Our Mission",
            eyebrow: "About Mission",
            headingBold: "DETER CRIME.",
            headingRegular: "REDUCE VULNERABILITY",
            description:
                "To bring together professional security services, security architecture, intelligent technology and community awareness to make people and their communities safer.",
            graphicSrc: "/images/mission.png",
            graphicAlt: "Our Mission target illustration",
            isCardGraphic: true,
        },
        {
            id: "vision",
            label: "Our Vision",
            eyebrow: "About Vision",
            headingBold: "SMARTER HOMES.",
            headingRegular: "SAFER COMMUNITIES",
            description:
                "To build a future where security is integrated into everyday life—supported by trained professionals, intelligent technology and connected communities.",
            graphicSrc: "/images/vision.png",
            graphicAlt: "Our Vision illustration",
        },
        {
            id: "approach",
            label: "Our Approach",
            eyebrow: "About Approach",
            headingBold: "THE BEST SECURITY",
            headingRegular: "WORKS TOGETHER.",
            bullets: [
                "Trained personnel provides vigilance and judgment.",
                "Security architecture reduces vulnerabilities.",
                "Technology improves awareness and monitoring.",
                "Connected communities strengthen the flow of information.",
                "Together, these capabilities form our approach to protection.",
            ],
            pillars: [
                {
                    title: "HUMAN PROTECTION",
                    description:
                        "Professional security personnel providing vigilance, presence and protection.",
                },
                {
                    title: "SECURITY ARCHITECTURE",
                    description:
                        "Identifying vulnerabilities and integrating security into the places where people live and work.",
                },
                {
                    title: "CONNECTED TECHNOLOGY",
                    description:
                        "Using monitoring systems, cameras, alarms, sensors, applications and intelligent technology to improve awareness and protection.",
                },
                {
                    title: "COMMUNITY AWARENESS",
                    description:
                        "Giving people better ways to stay informed, share relevant information and participate in their own safety",
                },
            ],
            graphicSrc: "/images/mission-image (1).png",
            graphicAlt: "Our Approach connected security shield illustration",
        },
    ],
};