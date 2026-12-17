export interface AboutHeroData {
    bgImageSrc: string;
    title: string;
    subtitleUpper: string;
    subtitleLower: string;
}

export interface AboutStoryData {
    imageSrc: string;
    imageAlt: string;
    headingLine1: string;
    headingLine2: string;
    paragraphs: string[];
    highlightsLabel: string;
    highlights: string[];
    ctaLabel: string;
    ctaHref: string;
}

export interface AboutFounderData {
    eyebrow: string;
    name: string;
    role: string;
    paragraphs: string[];
    ctaLabel: string;
    ctaHref: string;
    portraitSrc: string;
    portraitAlt: string;
}

export interface AboutApproachItem {
    title: string;
    description: string;
}

export interface AboutPillarTab {
    id: "mission" | "vision" | "approach";
    label: string;
    eyebrow: string;
    headingBold: string;
    headingRegular: string;
    description?: string;
    bullets?: string[];
    pillars?: AboutApproachItem[];
    graphicSrc: string;
    graphicAlt: string;
    isCardGraphic?: boolean;
}

export interface AboutPillarsData {
    tabs: AboutPillarTab[];
}