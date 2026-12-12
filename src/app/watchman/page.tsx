import type { Metadata } from "next";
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
        <>
            <WatchmanHero />
            <WatchmanIntro />
            <WatchmanServices />
            <WatchmanPresence />
            <WatchmanJudgment />
        </>
    );
}