"use client";

import { useState } from "react";
import Image from "next/image";
import { ABOUT_PILLARS_DATA } from "@/data/about";

export function AboutPillars() {
    const [activeId, setActiveId] = useState<"mission" | "vision" | "values">(
        "mission"
    );

    const activeTab =
        ABOUT_PILLARS_DATA.tabs.find((tab) => tab.id === activeId) ??
        ABOUT_PILLARS_DATA.tabs[0];

    return (
        <section className="mt-12 w-full bg-[#F3F4F6] py-16 sm:py-20 lg:py-24">
            <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:px-16">
                {/* Left Tabs & Description */}
                <div className="lg:col-span-6">
                    <p className="text-xs font-medium text-[#3E6AE1]">
                        {ABOUT_PILLARS_DATA.eyebrow}
                    </p>

                    <h2 className="mt-2 text-2xl leading-snug text-slate-900 uppercase sm:text-3xl">
                        <span className="block font-bold">
                            {ABOUT_PILLARS_DATA.headingBold}
                        </span>
                        <span className="block font-normal">
                            {ABOUT_PILLARS_DATA.headingRegular}
                        </span>
                    </h2>

                    {/* Pill Tab Buttons */}
                    <div
                        role="tablist"
                        aria-label="Company pillars"
                        className="mt-5 flex flex-wrap items-center gap-2.5"
                    >
                        {ABOUT_PILLARS_DATA.tabs.map((tab) => {
                            const isActive = tab.id === activeId;

                            return (
                                <button
                                    key={tab.id}
                                    type="button"
                                    role="tab"
                                    aria-selected={isActive}
                                    onClick={() => setActiveId(tab.id)}
                                    className={`cursor-pointer rounded-full px-5 py-2 text-xs font-semibold transition-colors ${isActive
                                        ? "bg-[#0A3FFF] text-white shadow-xs"
                                        : "bg-white text-slate-700 hover:bg-slate-100"
                                        }`}
                                >
                                    {tab.label}
                                </button>
                            );
                        })}
                    </div>

                    <p className="mt-5 max-w-lg text-xs leading-relaxed text-slate-600 sm:text-sm">
                        {activeTab.description}
                    </p>
                </div>

                {/* Right Graphic Card */}
                <div className="flex justify-center lg:col-span-6 lg:justify-end">
                    <div className="relative flex h-[220px] w-full max-w-[340px] items-center justify-center overflow-hidden rounded-2xl bg-white p-6 shadow-[0_8px_24px_rgba(15,23,42,0.06)] sm:h-[240px] sm:max-w-[360px]">
                        <div className="relative h-full w-full">
                            <Image
                                src={activeTab.graphicSrc}
                                alt={activeTab.graphicAlt}
                                fill
                                className="object-contain"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}