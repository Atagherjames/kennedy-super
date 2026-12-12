export type ContactIconType = "phone" | "mail" | "location";
export type SocialPlatform = "twitter" | "instagram" | "discord";

export interface ContactDetailItem {
    id: string;
    icon: ContactIconType;
    label: string;
    href?: string;
}

export interface SocialLinkItem {
    id: string;
    platform: SocialPlatform;
    href: string;
    ariaLabel: string;
}

export interface ContactInfoData {
    heading: string;
    subheading: string;
    details: ContactDetailItem[];
    socials: SocialLinkItem[];
}

export interface ContactHeroData {
    title: string;
    subtitle: string;
    imageSrc: string;
    imageAlt: string;
}

export interface ContactFormData {
    firstNameLabel: string;
    firstNamePlaceholder: string;
    lastNameLabel: string;
    lastNamePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    subjectLabel: string;
    subjects: string[];
    messageLabel: string;
    messagePlaceholder: string;
    submitText: string;
}