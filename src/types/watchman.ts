export interface WatchmanHeroData {
    bgImageSrc: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    ctaLabel: string;
    ctaHref: string;
}

export interface WatchmanIntroData {
    imageSrc: string;
    imageAlt: string;
    headingLine1: string;
    headingLine2: string;
    headingLine3: string;
    paragraphs: string[];
    ctaLabel: string;
    ctaHref: string;
}

export interface WatchmanServicesData {
    heading: string;
    services: string[];
    imageSrc: string;
    imageAlt: string;
}

export interface WatchmanPresenceData {
    imageSrc: string;
    imageAlt: string;
    headingLine1: string;
    headingLine2: string;
    description: string;
}

export interface WatchmanPillarItem {
    id: string;
    tag: string;
    description: string;
    theme: "pink" | "blue" | "slate";
}

export interface WatchmanJudgmentData {
    eyebrow: string;
    headingLine1: string;
    headingLine2: string;
    pillars: WatchmanPillarItem[];
}