import { WATCHMAN_JUDGMENT_DATA } from "@/data/watchman";
import type { WatchmanPillarItem } from "@/types/watchman";

const THEME_STYLES: Record<
    WatchmanPillarItem["theme"],
    {
        bg: string;
        badgeText: string;
        pinColor: string;
    }
> = {
    pink: {
        bg: "bg-[#EC48991A]",
        badgeText: "text-[#3F0601]",
        pinColor: "#3F0601",
    },
    blue: {
        bg: "bg-[#9D87FF33]",
        badgeText: "text-[#281158]",
        pinColor: "#281158",
    },
    slate: {
        bg: "bg-[#25054226]",
        badgeText: "text-[#393C41]",
        pinColor: "#393C41",
    },
};

export function WatchmanJudgment() {
    return (
        <section className="w-full bg-white py-16 sm:py-20 lg:py-24">
            <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
                {/* Section Header */}
                <div className="text-center">
                    <p className="text-xs font-medium text-[#3E6AE1] sm:text-sm">
                        {WATCHMAN_JUDGMENT_DATA.eyebrow}
                    </p>
                    <h2 className="mt-2 text-2xl leading-snug font-bold tracking-wide text-slate-900 uppercase sm:text-3xl lg:text-[34px]">
                        <span className="block">{WATCHMAN_JUDGMENT_DATA.headingLine1}</span>
                        <span className="block">{WATCHMAN_JUDGMENT_DATA.headingLine2}</span>
                    </h2>
                </div>

                {/* 3 Pillar Cards */}
                <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3 lg:gap-8">
                    {WATCHMAN_JUDGMENT_DATA.pillars.map((pillar) => {
                        const styles = THEME_STYLES[pillar.theme];

                        return (
                            <div key={pillar.id} className="flex flex-col items-center">
                                {/* Top Pill Label */}
                                <span
                                    className={`rounded-sm px-6 py-1.5 text-[11px] font-bold tracking-wider uppercase ${styles.bg} ${styles.badgeText}`}
                                >
                                    {pillar.tag}
                                </span>

                                {/* Vertical Dumbbell Connector (Bigger Rounded Heads + 5px Bar Width) */}
                                <div className="flex flex-col items-center">
                                    <span
                                        className="-mt-1.5 z-10 h-4 w-4 rounded-full"
                                        style={{ backgroundColor: styles.pinColor }}
                                    />
                                    <span
                                        className="h-6 w-[5px]"
                                        style={{ backgroundColor: styles.pinColor }}
                                    />
                                    <span
                                        className="-mb-2 z-10 h-4 w-4 rounded-full"
                                        style={{ backgroundColor: styles.pinColor }}
                                    />
                                </div>

                                {/* Card Body */}
                                <div
                                    className={`flex min-h-[155px] w-full items-center justify-center rounded-xl px-6 py-7 text-center ${styles.bg}`}
                                >
                                    <p className="whitespace-pre-line text-xs leading-relaxed font-medium text-slate-700 sm:text-sm">
                                        {pillar.description}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}