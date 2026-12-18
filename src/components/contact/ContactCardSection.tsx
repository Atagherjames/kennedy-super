import { CONTACT_INFO_DATA, CONTACT_FORM_DATA } from "@/data/contact";
import { ContactInfoPanel } from "./ContactInfoPanel";
import { ContactFormPanel } from "./ContactFormPanel";

interface ContactCardSectionProps {
    isConsultation?: boolean;
}

export function ContactCardSection({
    isConsultation = false,
}: ContactCardSectionProps) {
    return (
        <section className="relative z-20 mx-auto -mt-44 max-w-6xl px-4 pb-20 sm:-mt-44 sm:px-6 lg:-mt-48 lg:px-8">
            <div className="grid grid-cols-1 gap-8 rounded-2xl bg-white p-4 shadow-[0_20px_60px_rgba(1,28,42,0.08)] sm:p-5 lg:grid-cols-12 lg:gap-10 lg:p-2.5">
                <ContactInfoPanel data={CONTACT_INFO_DATA} />
                <ContactFormPanel
                    data={CONTACT_FORM_DATA}
                    isConsultation={isConsultation}
                />
            </div>
        </section>
    );
}