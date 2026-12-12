import type { Metadata } from "next";
import { AboutFounder } from "@/components/about/AboutFounder";
import { AboutHero } from "@/components/about/AboutHero";
import { AboutPillars } from "@/components/about/AboutPillars";
import { AboutStory } from "@/components/about/AboutStory";

export const metadata: Metadata = {
    title: "About Us | Kennedy Group",
    description:
        "Protecting people, enabling progress. Learn about Kennedy Group's history since 1991, our founder Dr. Kennedy Amadi, and our integrated security ecosystem.",
};

export default function AboutPage() {
    return (
        <>
            <AboutHero />
            <AboutStory />
            <AboutFounder />
            <AboutPillars />
        </>
    );
}