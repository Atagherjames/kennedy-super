import { CONTACT_INFO_DATA, CONTACT_FORM_DATA } from "@/data/contact";
import { ContactInfoPanel } from "./ContactInfoPanel";
import { ContactFormPanel } from "./ContactFormPanel";

export function ContactCardSection() {
    return (
        <section className="relative z-20 mx-auto -mt-36 max-w-6xl px-4 pb-20 sm:-mt-44 sm:px-6 lg:-mt-48 lg:px-8">
            <div className="grid grid-cols-1 gap-8 rounded-2xl bg-white p-2.5 shadow-[0_20px_60px_rgba(1,28,42,0.08)] lg:grid-cols-12 lg:gap-10">
                <ContactInfoPanel data={CONTACT_INFO_DATA} />
                <ContactFormPanel data={CONTACT_FORM_DATA} />
            </div>
        </section>
    );
}