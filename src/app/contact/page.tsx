import type { Metadata } from "next";
import { ContactHero } from "@/components/contact/ContactHero";
import { ContactCardSection } from "@/components/contact/ContactCardSection";

export async function generateMetadata({
    searchParams,
}: {
    searchParams: Promise<{ type?: string }>;
}): Promise<Metadata> {
    const { type } = await searchParams;
    const isConsultation = type === "consultation";

    return {
        title: isConsultation
            ? "Book a Consultation | Kennedy Group"
            : "Contact Us | Kennedy Group",
        description: isConsultation
            ? "Schedule a security consultation with Kennedy Group Security, Surveillance & Personal Protection."
            : "Any question or remarks? Reach out to Kennedy Group Security, Surveillance & Personal Protection.",
    };
}

export default async function ContactPage({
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