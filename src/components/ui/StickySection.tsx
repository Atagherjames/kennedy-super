"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface StickySectionProps {
    children: React.ReactNode;
    zIndex: number;
    className?: string;
}

export function StickySection({
    children,
    zIndex,
    className = "",
}: StickySectionProps) {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"],
    });

    const scale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);
    const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.85]);

    return (
        <div
            ref={ref}
            style={{ zIndex }}
            className={`relative flex min-h-[calc(100vh-4rem)] w-full flex-col justify-center overflow-hidden lg:snap-start ${className}`}
        >
            <motion.div
                style={{ opacity }}
                className="flex h-full w-full flex-1 flex-col justify-center"
            >
                {children}
            </motion.div>
        </div>
    );
}