"use client";

import { useState } from "react";
import Image from "next/image";
import { ABOUT_PILLARS_DATA } from "@/data/about";
import type { AboutPillarTab } from "@/types/about";

export function AboutPillars() {
    const [activeId, setActiveId] = useState<AboutPillarTab["id"]>("mission");

    const activeTab =
        ABOUT_PILLARS_DATA.tabs.find((tab) => tab.id === activeId) ??
        ABOUT_PILLARS_DATA.tabs[0];

    return (
        <section className="mt-12 w-full bg-[#F3F4F6] py-16 sm:py-20 lg:py-24">
            <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
                <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
                    {/* Left Tabs & Description */}
                    <div className="lg:col-span-6">
                        <p className="text-xs font-medium text-[#3E6AE1]">
                            {activeTab.eyebrow}
                        </p>

                        <h2 className="mt-2 text-2xl leading-snug text-slate-900 uppercase sm:text-3xl">
                            <span className="block font-bold">
                                {activeTab.headingBold}
                            </span>
                            <span className="block font-normal">
                                {activeTab.headingRegular}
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
                                        className={`cursor-pointer rounded-full px-3.5 py-2 text-[11px] font-semibold transition-colors sm:px-5 sm:text-xs ${
                                            isActive
                                                ? "bg-[#0A3FFF] text-white shadow-xs"
                                                : "bg-white text-slate-700 hover:bg-slate-100"
                                        }`}
                                    >
                                        {tab.label}
                                    </button>
                                );
                            })}
                        </div>

                        {activeTab.description && (
                            <p className="mt-5 max-w-lg text-xs leading-relaxed text-slate-600 sm:text-sm">
                                {activeTab.description}
                            </p>
                        )}

                        {activeTab.bullets && activeTab.bullets.length > 0 && (
                            <ul className="mt-5 max-w-lg space-y-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                                {activeTab.bullets.map((bullet) => (
                                    <li
                                        key={bullet}
                                        className="flex items-start gap-2"
                                    >
                                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-slate-500" />
                                        <span>{bullet}</span>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>

                    {/* Right Graphic Card */}
                    <div className="flex justify-center lg:col-span-6 lg:justify-end">
                        <div
                            className={`relative flex h-[220px] w-full max-w-[360px] items-center justify-center overflow-hidden rounded-2xl shadow-[0_8px_24px_rgba(15,23,42,0.08)] sm:h-[250px] sm:max-w-[380px] ${
                                activeTab.isCardGraphic
                                    ? "bg-white p-6"
                                    : "bg-[#030A17]"
                            }`}
                        >
                            {activeTab.isCardGraphic ? (
                                <div className="relative h-full w-full">
                                    <Image
                                        src={activeTab.graphicSrc}
                                        alt={activeTab.graphicAlt}
                                        fill
                                        className="object-contain"
                                    />
                                </div>
                            ) : (
                                <Image
                                    src={activeTab.graphicSrc}
                                    alt={activeTab.graphicAlt}
                                    fill
                                    className="object-cover"
                                />
                            )}
                        </div>
                    </div>
                </div>

                {/* Approach 4-Item Grid */}
                {activeTab.pillars && activeTab.pillars.length > 0 && (
                    <div className="mt-14 grid grid-cols-1 gap-x-12 gap-y-8 sm:grid-cols-2 lg:mt-16">
                        {activeTab.pillars.map((item) => (
                            <div key={item.title} className="max-w-md">
                                <h3 className="text-xs font-bold tracking-wide text-slate-900 uppercase sm:text-sm">
                                    {item.title}
                                </h3>
                                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                                    {item.description}
                                </p>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}
