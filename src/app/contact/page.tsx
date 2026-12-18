import { Suspense } from "react";
import type { Metadata } from "next";
import { ContactHero } from "@/components/contact/ContactHero";
import { ContactCardSection } from "@/components/contact/ContactCardSection";

export const metadata: Metadata = {
    title: "Contact Us | Kennedy Group",
    description:
        "Reach out to Kennedy Group Security, Surveillance & Personal Protection.",
};

async function ContactContent({
    searchParams,
}: {
    searchParams: Promise<{ type?: string }>;
}) {
    const { type } = await searchParams;
    const isConsultation = type === "consultation";

    return (
        <>
            <ContactHero isConsultation={isConsultation} />
            <ContactCardSection isConsultation={isConsultation} />
        </>
    );
}

export default function ContactPage({
    searchParams,
}: {
    searchParams: Promise<{ type?: string }>;
}) {
    return (
        <Suspense fallback={<div className="min-h-screen bg-white" />}>
            <ContactContent searchParams={searchParams} />
        </Suspense>
    );
}