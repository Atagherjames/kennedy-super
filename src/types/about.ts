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

export interface AboutPillarTab {
    id: "mission" | "vision" | "values";
    label: string;
    description: string;
    graphicSrc: string;
    graphicAlt: string;
}

export interface AboutPillarsData {
    eyebrow: string;
    headingBold: string;
    headingRegular: string;
    tabs: AboutPillarTab[];
}