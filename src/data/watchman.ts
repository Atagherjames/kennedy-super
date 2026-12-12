import type {
    WatchmanHeroData,
    WatchmanIntroData,
    WatchmanJudgmentData,
    WatchmanPresenceData,
    WatchmanServicesData,
} from "@/types/watchman";

export const WATCHMAN_HERO_DATA: WatchmanHeroData = {
    bgImageSrc: "/images/watchman-hero.png",
    titleLine1: "MAXIMUM WATCHMAN",
    titleLine2: "PEOPLE ON THE GROUND.",
    subtitle: "Protection You Can See. Presence You Can Trust.",
    ctaLabel: "Deploy Watchman",
    ctaHref: "/contact",
};

export const WATCHMAN_INTRO_DATA: WatchmanIntroData = {
    imageSrc: "/images/watchman-concierge.png",
    imageAlt: "Trained Maximum Watchman security officer on duty",
    headingLine1: "Security begins with people",
    headingLine2: "who are trained to observe,",
    headingLine3: "assess and respond.",
    paragraphs: [
        "Maximum Watchman provides professional security personnel and protective services for homes, estates, businesses, institutions and events.",
        "Our officers are carefully selected, thoroughly vetted, and trained in modern surveillance, access management, and rapid incident response.",
    ],
    ctaLabel: "Deploy Watchman",
    ctaHref: "/contact",
};

export const WATCHMAN_SERVICES_DATA: WatchmanServicesData = {
    heading: "Our Services include:",
    services: [
        "Manned guarding",
        "Patrol",
        "Home and estate security",
        "Corporate security",
        "Close protection",
        "Event security",
        "Security training.",
    ],
    imageSrc: "/images/watchman-team.png",
    imageAlt: "Maximum Watchman security team in lobby",
};

export const WATCHMAN_PRESENCE_DATA: WatchmanPresenceData = {
    imageSrc: "/images/watchman-team-2.png",
    imageAlt: "Maximum Watchman officers on site",
    headingLine1: "MORE THAN A PHYSICAL",
    headingLine2: "PRESENCE",
    description:
        "We understand that every location presents its own security challenges. Our role is to provide the human presence and operational support required to help protect people, property and everyday activities.",
};

export const WATCHMAN_JUDGMENT_DATA: WatchmanJudgmentData = {
    eyebrow: "Maximum Watchman delivers dependable physical security services.",
    headingLine1: "TECHNOLOGY EXTENDS CAPABILITY.",
    headingLine2: "PEOPLE PROVIDE JUDGMENT.",
    pillars: [
        {
            id: "vision",
            tag: "OUR VISION",
            description:
                "To be a trusted provider of professional security services, where trained personnel and intelligent technology work together to create safer environments.",
            theme: "pink",
        },
        {
            id: "mission",
            tag: "OUR MISSION",
            description:
                "To protect people, property and operations through disciplined security personnel, vigilant service, effective monitoring and responsible use of technology.",
            theme: "blue",
        },
        {
            id: "promise",
            tag: "OUR PROMISE",
            description:
                "Proactive presence.\nBetter awareness.\nStronger protection.",
            theme: "slate",
        },
    ],
};