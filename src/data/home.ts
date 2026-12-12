import type {
  ActionButton,
  FeaturedSlideData,
  HeroSlide,
  ServiceCardData,
  StatItem,
} from "@/types/home";

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "hero-lobby",
    image: "/images/hero.png",
    alt: "Kennedy Group corporate reception and security personnel",
  },
  {
    id: "hero-command",
    image: "/images/next-gen-bg.svg",
    alt: "24/7 intelligent security operations center",
  },
  {
    id: "hero-surveillance",
    image: "/images/service-surveillance.svg",
    alt: "Smart access control and surveillance lobby",
  },
];

export const LEGACY_DATA = {
  headingPrefix: "35",
  headingHighlight1: "Years of Security",
  headingMiddle: "A",
  headingHighlight2: "legacy of Protection",
  subtitle: "End to end security solution delivered by experts.",
  stats: [
    { value: "35 +", label: "Always evolving" },
    { value: "3000 +", label: "Homes protected & People rescued" },
  ] satisfies StatItem[],
  actions: [
    { label: "Book Consultation", href: "/contact", variant: "dark" },
    { label: "Learn More", href: "/about", variant: "light" },
  ] satisfies ActionButton[],
  image: "/images/legacy-cyber.svg",
  imageAlt: "Digital security and cyber protection interface",
};

export const SERVICES_SLIDES: ServiceCardData[] = [
  {
    id: "surveillance",
    category: "CCTV Cameras",
    title: "Surveillance",
    description:
      "Intelligent CCTV with facial recognition, intrusion and people detection.",
    image: "/images/service-surveillance.svg",
    actions: [
      { label: "Request quote", href: "/contact?service=cctv", variant: "primary" },
      { label: "Learn More", href: "/watchman#surveillance", variant: "light" },
    ],
  },
  {
    id: "manned-security",
    category: "Manned security",
    title: "Physical Security",
    description:
      "Professional security personnel deployed for estates, offices, and VIPs.",
    image: "/images/service-physical.svg",
    actions: [
      {
        label: "Deploy Personnel",
        href: "/contact?service=manned",
        variant: "primary",
      },
      { label: "Learn More", href: "/watchman#manned", variant: "light" },
    ],
  },
  {
    id: "access-control",
    category: "Smart Entry",
    title: "Access Control",
    description:
      "Biometric turnstiles, ANPR gates, and visitor management systems.",
    image: "/images/hero-lobby.svg",
    actions: [
      { label: "Request quote", href: "/contact?service=access", variant: "primary" },
      { label: "Learn More", href: "/watchman#access", variant: "light" },
    ],
  },
  {
    id: "rapid-response",
    category: "Emergency Dispatch",
    title: "Rapid Response",
    description:
      "24/7 armed and tactical response teams connected to live command.",
    image: "/images/next-gen-bg.svg",
    actions: [
      { label: "Request quote", href: "/contact?service=response", variant: "primary" },
      { label: "Learn More", href: "/watchman#response", variant: "light" },
    ],
  },
  {
    id: "personal-safety",
    category: "Mobile Protection",
    title: "Personal Safety",
    description:
      "Instant SOS alerts, live location sharing, and community safety tools.",
    image: "/images/helpulse-showcase.svg",
    actions: [
      { label: "Get Helpulse", href: "/helpulse", variant: "primary" },
      { label: "Learn More", href: "/helpulse", variant: "light" },
    ],
  },
];

export const NEXT_GEN_DATA = {
  title: "Building the Next\nGeneration of Security",
  image: "/images/next-gen-bg.svg",
  tags: [
    "Smart Homes",
    "Safe Communities",
    "Corporate Protection",
    "Monitoring",
    "Private Investigators",
    "Strategic Partnerships",
    "Embedded Systems",
  ],
};

export const DUAL_PROMO_DATA = {
  helpulse: {
    title: "Get Helpulse App",
    description:
      "Personal and community safety technology designed to help people",
    image: "/images/promo-helpulse-phone.svg",
    imageAlt: "Helpulse mobile safety app preview",
    googlePlayHref: "#google-play",
    appStoreHref: "#app-store",
  },
  watchman: {
    title: "Secure what matters",
    description:
      "Maximum Watchman provides the human layer of the Kennedy group security",
    image: "/images/promo-watchman-team.svg",
    imageAlt: "Maximum Watchman trained security personnel",
    cta: {
      label: "Deploy Security personnel",
      href: "/watchman",
    },
  },
};

export const FEATURED_SLIDES: FeaturedSlideData[] = [
  {
    id: "helpulse-hand",
    title: "HELPULSE — IN YOUR HAND.",
    description:
      "Personal and community safety technology designed to help people stay informed, connected and better prepared.",
    image: "/images/helpulse-showcase.svg",
    showStoreBadges: true,
  },
  {
    id: "maximum-gate",
    title: "MAXIMUM SECURITY AT THE GATE.",
    description:
      "Professional security personnel trained to protect estates, corporate campuses, and high-value assets.",
    image: "/images/service-physical.svg",
    action: {
      label: "Deploy Security Personnel",
      href: "/watchman",
      variant: "primary",
    },
  },
  {
    id: "secure-tribe",
    title: "SECURE TRIBE — CONNECTED PROTECTION.",
    description:
      "Real-time community intelligence and rapid coordination when every second counts.",
    image: "/images/next-gen-bg.svg",
    action: {
      label: "Explore Secure Tribe",
      href: "/secure-tribe",
      variant: "primary",
    },
  },
];
