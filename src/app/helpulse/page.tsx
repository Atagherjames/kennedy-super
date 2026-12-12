import type { Metadata } from "next";
import { HelpulseHero } from "@/components/helpulse/HelPulseHero";


export const metadata: Metadata = {
    title: "Helpulse | Kennedy Group",
    description:
        "Helpulse safety in your hands. Never face it alone. Download on Google Play and the Apple App Store.",
};

export default function HelpulsePage() {
    return (
        <>
            <HelpulseHero />
        </>
    );
}