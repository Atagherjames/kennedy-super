import type { Metadata } from "next";
import { StickySection } from "@/components/ui/StickySection";
import { SecureTribeCta } from "@/components/secure-tribe/SecureTribeCta";
import { SecureTribeHero } from "@/components/secure-tribe/SecureTribeHero";
import { SecureTribeIntro } from "@/components/secure-tribe/SecureTribeIntro";
import { SecureTribeSolutions } from "@/components/secure-tribe/SecureTribeSolutions";

export const metadata: Metadata = {
    title: "Secure Tribe | Kennedy Group",
    description:
        "Security by design and architecture. We don't just add security—we build it into residential, commercial, and institutional spaces.",
};

export default function SecureTribePage() {
    return (
        <div className="snap-page relative">
            <StickySection zIndex={10} className="bg-slate-900">
                <SecureTribeHero />
            </StickySection>

            <StickySection zIndex={20} className="bg-white">
                <SecureTribeIntro />
            </StickySection>

            <StickySection zIndex={30} className="bg-[#F3F4F6]">
                <SecureTribeSolutions />
            </StickySection>

            <StickySection zIndex={40} className="bg-white">
                <SecureTribeCta />
            </StickySection>
        </div>
    );
}