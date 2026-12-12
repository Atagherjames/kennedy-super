import type {
    SecureTribeCtaData,
    SecureTribeHeroData,
    SecureTribeIntroData,
    SecureTribeSolutionsData,
} from "@/types/secureTribe";

export const SECURE_TRIBE_HERO_DATA: SecureTribeHeroData = {
    videoSrc: "/videos/secure-tribe-hero.mp4",
    posterSrc: "/images/secure-tribe.png",
    titleLine1: "SECURE TRIBE",
    titleLine2: "SECURITY BY DESIGN AND",
    titleLine3: "ARCHITECTURE",
    subtitle: "We Don't Just Add Security. We Build It In.",
    ctaLabel: "Request Consultation",
    ctaHref: "/contact",
};

export const SECURE_TRIBE_INTRO_DATA: SecureTribeIntroData = {
    bgImageSrc: "/images/secure-tribe-intro.png",
    headingLine1: "Security should not be an",
    headingLine2: "afterthought.",
    paragraph1:
        "SecureTribe begins with the environment itself — understanding how a property is designed, how people use it and where vulnerabilities may exist.",
    paragraph2:
        "We help integrate security into the planning, design and development of residential, commercial and institutional spaces.",
    featureImageSrc: "/images/secure-tribe-intro-checker.png",
    featureImageAlt: "Architectural security design integration",
};

export const SECURE_TRIBE_SOLUTIONS_DATA: SecureTribeSolutionsData = {
    bgImageSrc: "/images/secure-tribe-solutions.png",
    headingLine1: "Security can then be incorporated into",
    headingLine2: "the property through solutions such as:",
    leftColumn: [
        "safe rooms;",
        "strong rooms;",
        "hidden rooms;",
        "vaults;",
        "secure storage;",
        "security doors;",
    ],
    rightColumn: [
        "CCTV;",
        "alarms;",
        "sensors;",
        "access control;",
        "perimeter protection; and",
        "intelligent security systems.",
    ],
};

export const SECURE_TRIBE_CTA_DATA: SecureTribeCtaData = {
    bgImageSrc: "/images/secure-tribe-solution-cta.png",
    headingLine1: "WE MAKE THE PROPERTY ITSELF PART",
    headingLine2: "OF THE PROTECTION.",
    description:
        "This security-by-design approach takes Kennedy Group beyond conventional guarding — bringing protection into the very structure and environment where people live and work.",
    ctaLabel: "Request Consultation",
    ctaHref: "/contact",
};