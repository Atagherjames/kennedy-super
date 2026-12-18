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
    id: "hero-watchman",
    image: "/images/watchman-hero.png",
    alt: "Maximum Watchman security personnel",
    title: "Maximum Watchman",
    subtitle:
      "Professional security personnel providing presence, vigilance and protection.",
    actions: [
      { label: "Deploy Personnel", href: "/contact?service=manned", variant: "primary" },
      { label: "Learn More", href: "/watchman", variant: "light" },
    ],
  },
  {
    id: "hero-helpulse",
    image: "/images/pulse.png",
    alt: "Helpulse personal safety mobile app",
    title: "Helpulse",
    subtitle: "From Threat to Help - in Seconds",
    actions: [
      { label: "Get Helpulse", href: "/helpulse", variant: "primary" },
      { label: "Learn More", href: "/helpulse", variant: "light" },
    ],
  },
  {
    id: "hero-secure-tribe",
    image: "/images/secure-tribe.png",
    alt: "SecureTribe security by design and architecture",
    title: "Secure Tribe",
    subtitle:
      "We Study Site, Building Plans and Develop Security Architecture",
    actions: [
      {
        label: "Request Consultation",
        href: "/contact?type=consultation&service=secure-tribe",
        variant: "primary",
      },
      { label: "Learn More", href: "/secure-tribe", variant: "light" },
    ],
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
    { label: "Book Consultation", href: "/contact?type=consultation", variant: "dark" },
    { label: "Learn More", href: "/about", variant: "light" },
  ] satisfies ActionButton[],
  video: "/videos/legacy-cyber.mp4",
  image: "/images/home-security.png",
  imageAlt: "Digital security and cyber protection interface",
};

export const SERVICES_SLIDES: ServiceCardData[] = [
  {
    id: "surveillance",
    category: "CCTV Cameras",
    title: "Surveillance",
    description:
      "Intelligent CCTV with facial recognition, intrusion and people detection.",
    image: "/images/Picture → Model Y L.png",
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
    image: "/images/watchman-hero.png",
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
    image: "/images/hero.png",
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
    image: "/images/contact-hero.png",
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
    image: "/images/pulse.png",
    actions: [
      { label: "Get Helpulse", href: "/helpulse", variant: "primary" },
      { label: "Learn More", href: "/helpulse", variant: "light" },
    ],
  },
];

export const NEXT_GEN_DATA = {
  title: "Building the Next\nGeneration of Security",
  image: "/images/kennedy-command-center.png",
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
    image: "/images/pulse.png",
    imageAlt: "Helpulse mobile safety app preview",
    googlePlayHref: "#google-play",
    appStoreHref: "#app-store",
  },
  watchman: {
    title: "Secure what matters",
    description:
      "Maximum Watchman provides the human layer of the Kennedy group security",
    image: "/images/watchman-team-2.png",
    imageAlt: "Maximum Watchman trained security personnel",
    cta: {
      label: "Deploy Security personnel",
      href: "/contact?service=manned",
    },
  },
};

export const FEATURED_SLIDES: FeaturedSlideData[] = [
  {
    id: "helpulse-hand",
    title: "HELPULSE — IN YOUR HAND.",
    description:
      "Personal and community safety technology designed to help people stay informed, connected and better prepared.",
    image: "/images/pulse.png",
    showStoreBadges: true,
  },
  {
    id: "maximum-gate",
    title: "MAXIMUM SECURITY AT THE GATE.",
    description:
      "Professional security personnel trained to protect estates, corporate campuses, and high-value assets.",
    image: "/images/watchman-hero.png",
    action: {
      label: "Deploy Security Personnel",
      href: "/contact?service=manned",
      variant: "primary",
    },
  },
  {
    id: "secure-tribe",
    title: "SECURE TRIBE — CONNECTED PROTECTION.",
    description:
      "Real-time community intelligence and rapid coordination when every second counts.",
    image: "/images/secure-tribe.png",
    action: {
      label: "Explore Secure Tribe",
      href: "/secure-tribe",
      variant: "primary",
    },
  },
];