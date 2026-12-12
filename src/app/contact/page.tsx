import type { Metadata } from "next";
import { ContactHero } from "@/components/contact/ContactHero";
import { ContactCardSection } from "@/components/contact/ContactCardSection";

export const metadata: Metadata = {
    title: "Contact Us | Kennedy Group",
    description:
        "Any question or remarks? Reach out to Kennedy Group Security, Surveillance & Personal Protection.",
};

export default function ContactPage() {
    return (
        <>
            <ContactHero />
            <ContactCardSection />
        </>
    );
}