import type { Metadata } from "next";
import { SecureTribeCta } from "@/components/secure-tribe/SecureTribeCta";
import { SecureTribeHero } from "@/components/secure-tribe/SecureTribeHero";
import { SecureTribeIntro } from "@/components/secure-tribe/SecureTribeIntro";
import { SecureTribeSolutions } from "@/components/secure-tribe/SecureTribeSolutions";

export const metadata: Metadata = {
    title: "Secure Tribe | Kennedy Group",
    description:
        "Security by design and architecture. We don't just add security—we build it into residential, commercial, and institutional spaces.",
};

export default function SecureTribePage() {
    return (
        <>
            <SecureTribeHero />
            <SecureTribeIntro />
            <SecureTribeSolutions />
            <SecureTribeCta />
        </>
    );
}