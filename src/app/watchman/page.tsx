import type { Metadata } from "next";
import { StickySection } from "@/components/ui/StickySection";
import { WatchmanHero } from "@/components/watchman/WatchmanHero";
import { WatchmanIntro } from "@/components/watchman/WatchmanIntro";
import { WatchmanJudgment } from "@/components/watchman/WatchmanJudgment";
import { WatchmanPresence } from "@/components/watchman/WatchmanPresence";
import { WatchmanServices } from "@/components/watchman/WatchmanServices";

export const metadata: Metadata = {
    title: "Maximum Watchman | Kennedy Group",
    description:
        "People on the ground. Protection you can see, presence you can trust—professional manned guarding, patrols, and protective services.",
};

export default function WatchmanPage() {
    return (
        <div className="snap-page relative">
            <StickySection zIndex={10} className="bg-slate-900">
                <WatchmanHero />
            </StickySection>

            <StickySection zIndex={20} className="bg-[#F3F4F6]">
                <WatchmanIntro />
            </StickySection>

            <StickySection zIndex={30} className="bg-white">
                <WatchmanServices />
            </StickySection>

            <StickySection zIndex={40} className="bg-[var(--color-azure-56,#3E6AE1)]">
                <WatchmanPresence />
            </StickySection>

            <StickySection zIndex={50} className="bg-white">
                <WatchmanJudgment />
            </StickySection>
        </div>
    );
}