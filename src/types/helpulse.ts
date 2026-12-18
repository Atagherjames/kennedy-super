export interface HelpulseSlide {
    id: string;
    align: "left" | "center";
    heading?: string;
    titleLines?: string[];
    bullets?: { label: string; text: string }[];
    subtitle?: string;
}

export interface HelpulseHeroData {
    videoSrc: string;
    posterSrc: string;
    googlePlayHref: string;
    appStoreHref: string;
    slides: HelpulseSlide[];
}