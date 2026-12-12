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
            label: "+1012 3456 789",
            href: "tel:+10123456789",
        },
        {
            id: "email",
            icon: "mail",
            label: "demo@gmail.com",
            href: "mailto:demo@gmail.com",
        },
        {
            id: "address",
            icon: "location",
            label: "132 Dartmouth Street Boston, Massachusetts 02156 United States",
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
    firstNamePlaceholder: "|",
    lastNameLabel: "Last Name",
    lastNamePlaceholder: "Doe",
    emailLabel: "Email",
    emailPlaceholder: "",
    phoneLabel: "Phone Number",
    phonePlaceholder: "+1 012 3456 789",
    subjectLabel: "Select Subject?",
    subjects: [
        "General Inquiry",
        "SecureTribe",
        "Helpulse",
        "Maximum Watchman",
    ],
    messageLabel: "Message",
    messagePlaceholder: "Write your message..",
    submitText: "Send Message",
};