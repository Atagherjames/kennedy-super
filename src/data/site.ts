import type {
  ContactItem,
  FooterLink,
  NavLink,
  SocialLink,
  TrustBadge,
} from "@/types/home";

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Watchman", href: "/watchman" },
  { label: "Helpulse", href: "/helpulse" },
  { label: "Secure Tribe", href: "/secure-tribe" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const TRUST_BADGES: TrustBadge[] = [
  { id: "monitoring", label: "24/7 Monitoring", icon: "monitoring" },
  { id: "trained", label: "Trained Security", icon: "trained" },
  { id: "team", label: "Dedicated Team", icon: "team" },
  { id: "results", label: "Proven Results", icon: "results" },
];

export const COMPANY_LINKS: FooterLink[] = [
  { label: "Maximum", href: "/watchman" },
  { label: "SecureTribe", href: "/secure-tribe" },
  { label: "Helpulse", href: "/helpulse" },
];

export const QUICK_LINKS: FooterLink[] = [
  { label: "Deploy Security", href: "/contact?service=manned" },
  { label: "About", href: "/about" },
  { label: "Download helpulse", href: "/helpulse" },
];

export const CONTACT_ITEMS: ContactItem[] = [
  {
    id: "phone",
    text: "0818956071",
    href: "tel:0818956071",
    icon: "phone",
  },
  {
    id: "email",
    text: "info@kennedygroupco.com",
    href: "mailto:info@kennedygroupco.com",
    icon: "email",
  },
  {
    id: "nigeria-office",
    text: "Nigeria Office: No. 22 B-Close, 32 Crescent Behind Evelyn Event Center, Off 3rd Avenue Gwarinpa, FCT, Abuja, Nigeria",
    icon: "location",
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { label: "LinkedIn", href: "https://linkedin.com", icon: "linkedin" },
  { label: "Facebook", href: "https://facebook.com", icon: "facebook" },
  { label: "Instagram", href: "https://instagram.com", icon: "instagram" },
  { label: "X (Twitter)", href: "https://x.com", icon: "x" },
];

export const LEGAL_LINKS: FooterLink[] = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms & Services", href: "/terms" },
  { label: "Terms of Use", href: "/terms-of-use" },
];
