export interface NavLink {
  label: string;
  href: string;
}

export interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  title?: string;
  subtitle?: string;
  actions?: ActionButton[];
}

export interface StatItem {
  value: string;
  label: string;
}

export interface ActionButton {
  label: string;
  href: string;
  variant: "primary" | "secondary" | "dark" | "light";
}

export interface ServiceCardData {
  id: string;
  category: string;
  title: string;
  description: string;
  image: string;
  actions: ActionButton[];
}

export interface FeaturedSlideData {
  id: string;
  title: string;
  description: string;
  image: string;
  badgeText?: string;
  showStoreBadges?: boolean;
  action?: ActionButton;
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface ContactItem {
  id: string;
  text: string;
  href?: string;
  icon: "location" | "email" | "phone" | "support" | "clock";
}

export interface SocialLink {
  label: string;
  href: string;
  icon: "linkedin" | "facebook" | "instagram" | "x";
}

export interface TrustBadge {
  id: string;
  label: string;
  icon: "monitoring" | "trained" | "team" | "results";
}
