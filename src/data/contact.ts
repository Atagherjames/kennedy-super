import type {
    ContactHeroData,
    ContactInfoData,
    ContactFormData,
} from "@/types/contact";

export const CONTACT_HERO_DATA: ContactHeroData = {
    title: "Contact Us",
    subtitle: "Any question or remarks? Just write us a message!",
    imageSrc: "/images/contact-hero.png",
    imageAlt: "Kennedy Group physical security and access control",
};

export const CONTACT_INFO_DATA: ContactInfoData = {
    heading: "Contact Information",
    subheading: "Say something to start a live chat!",
    details: [
        {
            id: "phone",
            icon: "phone",
            label: "0818956071",
            href: "tel:0818956071",
        },
        {
            id: "email",
            icon: "mail",
            label: "info@kennedygroupco.com",
            href: "mailto:info@kennedygroupco.com",
        },
        {
            id: "malaysia-office",
            icon: "location",
            label:
                "Malaysia Office: Kennedy Amadi Holdings Sdn Bhd No.2750 Jalan Changkat Permata, Taman Permata, 53100 Kuala Lumpur, Malaysia",
        },
        {
            id: "nigeria-office",
            icon: "location",
            label:
                "Nigeria Office: No. 22 B-Close, 32 Crescent Behind Evelyn Event Center, Off 3rd Avenue Gwarinpa, FCT, Abuja, Nigeria",
        },
    ],
    socials: [
        {
            id: "twitter",
            platform: "twitter",
            href: "https://twitter.com",
            ariaLabel: "Follow Kennedy Group on Twitter",
        },
        {
            id: "instagram",
            platform: "instagram",
            href: "https://instagram.com",
            ariaLabel: "Follow Kennedy Group on Instagram",
        },
        {
            id: "discord",
            platform: "discord",
            href: "https://discord.com",
            ariaLabel: "Join Kennedy Group on Discord",
        },
    ],
};

export const CONTACT_FORM_DATA: ContactFormData = {
    firstNameLabel: "First Name",
    firstNamePlaceholder: "",
    lastNameLabel: "Last Name",
    lastNamePlaceholder: "",
    emailLabel: "Email",
    emailPlaceholder: "",
    phoneLabel: "Phone Number",
    phonePlaceholder: "",
    subjectLabel: "Select Subject?",
    subjects: [
        "General Inquiry",
        "Secure Tribe",
        "Helpulse",
        "Maximum Watchman",
    ],
    messageLabel: "Message",
    messagePlaceholder: "Write your message..",
    submitText: "Send Message",
};