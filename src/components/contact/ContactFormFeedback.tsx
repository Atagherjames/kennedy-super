"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const LOADING_STEPS = [
    "Encrypting your inquiry...",
    "Routing to Kennedy Group...",
    "Finalizing submission...",
];

interface ContactFormFeedbackProps {
    status: "idle" | "submitting" | "success";
    onReset: () => void;
}

export function ContactFormFeedback({
    status,
    onReset,
}: ContactFormFeedbackProps) {
    const [stepIndex, setStepIndex] = useState(0);

    useEffect(() => {
        if (status !== "submitting") {
            setStepIndex(0);
            return;
        }

        const interval = window.setInterval(() => {
            setStepIndex((prev) =>
                prev < LOADING_STEPS.length - 1 ? prev + 1 : prev
            );
        }, 600);

        return () => window.clearInterval(interval);
    }, [status]);

    return (
        <AnimatePresence mode="wait">
            {status === "submitting" && (
                <motion.div
                    key="submitting"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="absolute inset-0 z-20 flex flex-col items-center justify-center rounded-xl bg-white/95 p-8 text-center backdrop-blur-sm"
                >
                    {/* Dual-ring animated spinner with pulsing core */}
                    <div className="relative flex h-16 w-16 items-center justify-center">
                        <span
                            className="absolute inset-0 rounded-full border-4 border-slate-200"
                            aria-hidden="true"
                        />
                        <motion.span
                            className="absolute inset-0 rounded-full border-4 border-transparent border-t-[#3E6AE1]"
                            animate={{ rotate: 360 }}
                            transition={{
                                repeat: Infinity,
                                duration: 0.85,
                                ease: "linear",
                            }}
                            aria-hidden="true"
                        />
                        <motion.span
                            className="h-3 w-3 rounded-full bg-[#3E6AE1]"
                            animate={{ scale: [1, 1.35, 1], opacity: [0.6, 1, 0.6] }}
                            transition={{
                                repeat: Infinity,
                                duration: 1.2,
                                ease: "easeInOut",
                            }}
                            aria-hidden="true"
                        />
                    </div>

                    {/* Cycling status text */}
                    <div className="mt-6 h-6 overflow-hidden">
                        <AnimatePresence mode="wait">
                            <motion.p
                                key={stepIndex}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.25 }}
                                className="text-sm font-semibold text-[#1e2530]"
                            >
                                {LOADING_STEPS[stepIndex]}
                            </motion.p>
                        </AnimatePresence>
                    </div>

                    {/* Smooth progress bar */}
                    <div className="mt-4 h-1.5 w-48 overflow-hidden rounded-full bg-slate-100">
                        <motion.div
                            className="h-full rounded-full bg-[#3E6AE1]"
                            initial={{ width: "0%" }}
                            animate={{ width: "100%" }}
                            transition={{ duration: 1.8, ease: "easeInOut" }}
                        />
                    </div>
                </motion.div>
            )}

            {status === "success" && (
                <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    className="absolute inset-0 z-20 flex flex-col items-center justify-center rounded-xl bg-white p-8 text-center"
                >
                    {/* Animated success circle & checkmark */}
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{
                            type: "spring",
                            stiffness: 260,
                            damping: 18,
                        }}
                        className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50 ring-8 ring-emerald-50/50"
                    >
                        <svg
                            className="h-10 w-10 text-emerald-600"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={2.75}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <motion.path
                                d="M5 13l4 4L19 7"
                                initial={{ pathLength: 0 }}
                                animate={{ pathLength: 1 }}
                                transition={{
                                    delay: 0.2,
                                    duration: 0.45,
                                    ease: "easeOut",
                                }}
                            />
                        </svg>
                    </motion.div>

                    <motion.h3
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.35 }}
                        className="mt-6 text-2xl font-bold tracking-tight text-[#1e2530]"
                    >
                        Message Sent!
                    </motion.h3>

                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.35 }}
                        className="mt-2 max-w-sm text-sm leading-relaxed text-slate-600"
                    >
                        Thank you for reaching out to Kennedy Group. Our team has received
                        your message and will get back to you shortly.
                    </motion.p>

                    <motion.button
                        type="button"
                        onClick={onReset}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 0.35 }}
                        className="mt-7 inline-flex h-[40px] min-h-[40px] items-center justify-center rounded-[4px] bg-[#3E6AE1] px-6 text-xs font-medium tracking-wide text-white shadow-sm transition-colors hover:bg-[#3459c4]"
                    >
                        Send Another Message
                    </motion.button>
                </motion.div>
            )}
        </AnimatePresence>
    );
}