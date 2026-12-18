"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HELPULSE_HERO_DATA } from "@/data/helpulse";
import { StoreBadges } from "@/components/ui/StoreBadges";

const AUTO_PLAY_INTERVAL = 5000;

export function HelpulseHero() {
    const [activeIndex, setActiveIndex] = useState(0);

    const slides = HELPULSE_HERO_DATA.slides;
    const currentSlide = slides[activeIndex];

    useEffect(() => {
        const timer = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % slides.length);
        }, AUTO_PLAY_INTERVAL);

        return () => clearInterval(timer);
    }, [slides.length]);

    return (
        <section className="relative flex h-[calc(100vh-4rem-1px)] w-full items-center justify-center overflow-hidden bg-slate-900">
            {/* Persistent Looping Background Video */}
            <video
                autoPlay
                loop
                muted
                playsInline
                poster={HELPULSE_HERO_DATA.posterSrc}
                className="absolute inset-0 h-full w-full object-cover object-[72%_20%] sm:object-[65%_20%]"
            >
                <source src={HELPULSE_HERO_DATA.videoSrc} type="video/mp4" />
            </video>

            {/* Consistent Dark Overlay so All 4 Slides Stay Readable */}
            <div className="absolute inset-0 bg-black/55" />

            {/* Animated Slide Content (All Centered) */}
            <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center px-6 text-center sm:px-10 lg:px-16">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentSlide.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -16 }}
                        transition={{ duration: 0.45, ease: "easeOut" }}
                        className="flex max-w-3xl flex-col items-center"
                    >
                        {/* Slide 1: Uppercase Multi-Line Title */}
                        {currentSlide.titleLines && (
                            <h1 className="text-2xl leading-[1.2] font-bold tracking-wide text-white uppercase sm:text-4xl lg:text-[42px]">
                                {currentSlide.titleLines.map((line) => (
                                    <span key={line} className="block">
                                        {line}
                                    </span>
                                ))}
                            </h1>
                        )}

                        {/* Slides 2–4: Standard Heading */}
                        {currentSlide.heading && (
                            <h2 className="text-2xl leading-tight font-bold text-white sm:text-4xl lg:text-[40px]">
                                {currentSlide.heading}
                            </h2>
                        )}

                        {/* Slide 2: Three Areas List */}
                        {currentSlide.bullets && (
                            <ul className="mt-5 space-y-2.5 text-sm text-slate-100 sm:text-base lg:text-lg">
                                {currentSlide.bullets.map((item) => (
                                    <li key={item.label}>
                                        <span className="font-bold tracking-wide text-white">
                                            {item.label}
                                        </span>{" "}
                                        {item.text}
                                    </li>
                                ))}
                            </ul>
                        )}

                        {/* Slide 4: Subtitle */}
                        {currentSlide.subtitle && (
                            <p className="mt-3 text-base font-medium text-slate-100 sm:text-lg">
                                {currentSlide.subtitle}
                            </p>
                        )}

                        {/* Google Play & Apple Store Badges */}
                        <div className="mt-8">
                            <StoreBadges
                                size="lg"
                                googlePlayHref={HELPULSE_HERO_DATA.googlePlayHref}
                                appStoreHref={HELPULSE_HERO_DATA.appStoreHref}
                            />
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>
        </section>
    );
}