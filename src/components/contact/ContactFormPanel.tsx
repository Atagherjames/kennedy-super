"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Check } from "lucide-react";
import { ContactFormFeedback } from "@/components/contact/ContactFormFeedback";
import type { ContactFormData } from "@/types/contact";

interface ContactFormPanelProps {
    data: ContactFormData;
    isConsultation?: boolean;
}

export function ContactFormPanel({
    data,
    isConsultation = false,
}: ContactFormPanelProps) {
    const defaultSubject = isConsultation
        ? data.subjects.find((s) => s.toLowerCase().includes("consult")) ??
        data.subjects[0]
        : data.subjects[0];

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [selectedSubject, setSelectedSubject] = useState(defaultSubject);
    const [message, setMessage] = useState("");
    const [status, setStatus] = useState<"idle" | "submitting" | "success">(
        "idle"
    );

    useEffect(() => {
        setSelectedSubject(defaultSubject);
    }, [defaultSubject]);

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setStatus("submitting");

        // Simulated backend delay for demo (matches the 1.8s progress bar)
        await new Promise((resolve) => setTimeout(resolve, 1800));

        setStatus("success");
    }

    function handleReset() {
        setFirstName("");
        setLastName("");
        setEmail("");
        setPhone("");
        setSelectedSubject(defaultSubject);
        setMessage("");
        setStatus("idle");
    }

    return (
        <div className="relative order-1 px-2 py-4 sm:px-6 sm:py-6 lg:order-2 lg:col-span-7">
            <ContactFormFeedback status={status} onReset={handleReset} />

            <form
                onSubmit={handleSubmit}
                className="flex h-full flex-col justify-between"
            >
                <div className="mb-7 lg:hidden">
                    <h2 className="text-2xl font-bold tracking-tight text-[#011C2A]">
                        Contact Information
                    </h2>
                    <p className="mt-1.5 text-sm text-[#8D8D8D]">
                        Say something to start a live chat!
                    </p>
                </div>

                <div className="space-y-8">
                    {/* Row 1: First Name & Last Name */}
                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                        <div className="group">
                            <label
                                htmlFor="firstName"
                                className="block text-xs font-medium text-[#8D8D8D] transition-colors group-focus-within:text-[#011C2A]"
                            >
                                {data.firstNameLabel}
                            </label>
                            <input
                                id="firstName"
                                type="text"
                                required
                                autoFocus
                                value={firstName}
                                onChange={(e) => setFirstName(e.target.value)}
                                placeholder={data.firstNamePlaceholder}
                                className="mt-1.5 w-full border-b border-[#8D8D8D] bg-transparent pb-2 text-sm font-medium text-[#011C2A] placeholder:text-[#8D8D8D] focus:border-[#011C2A] focus:outline-none"
                            />
                        </div>

                        <div className="group">
                            <label
                                htmlFor="lastName"
                                className="block text-xs font-medium text-[#011C2A]"
                            >
                                {data.lastNameLabel}
                            </label>
                            <input
                                id="lastName"
                                type="text"
                                required
                                value={lastName}
                                onChange={(e) => setLastName(e.target.value)}
                                placeholder={data.lastNamePlaceholder}
                                className="mt-1.5 w-full border-b border-[#8D8D8D] bg-transparent pb-2 text-sm font-medium text-[#011C2A] placeholder:text-[#8D8D8D] focus:border-[#011C2A] focus:outline-none"
                            />
                        </div>
                    </div>

                    {/* Row 2: Email & Phone Number */}
                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                        <div className="group">
                            <label
                                htmlFor="email"
                                className="block text-xs font-medium text-[#8D8D8D] transition-colors group-focus-within:text-[#011C2A]"
                            >
                                {data.emailLabel}
                            </label>
                            <input
                                id="email"
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder={data.emailPlaceholder}
                                className="mt-1.5 w-full border-b border-[#8D8D8D] bg-transparent pb-2 text-sm font-medium text-[#011C2A] placeholder:text-[#8D8D8D]/70 focus:border-[#011C2A] focus:outline-none"
                            />
                        </div>

                        <div className="group">
                            <label
                                htmlFor="phone"
                                className="block text-xs font-medium text-[#011C2A]"
                            >
                                {data.phoneLabel}
                            </label>
                            <input
                                id="phone"
                                type="tel"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                placeholder={data.phonePlaceholder}
                                className="mt-1.5 w-full border-b border-[#011C2A] bg-transparent pb-2 text-sm font-medium text-[#011C2A] placeholder:text-[#011C2A] focus:border-[#011C2A] focus:outline-none"
                            />
                        </div>
                    </div>

                    {/* Row 3: Select Subject Radio Group */}
                    <div>
                        <span className="block text-sm font-bold text-[#011C2A]">
                            {data.subjectLabel}
                        </span>
                        <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 sm:flex sm:flex-wrap sm:items-center sm:gap-x-6">
                            {data.subjects.map((subject) => {
                                const isSelected = selectedSubject === subject;

                                return (
                                    <button
                                        key={subject}
                                        type="button"
                                        onClick={() => setSelectedSubject(subject)}
                                        className="flex cursor-pointer items-center gap-2.5 text-left"
                                    >
                                        <span
                                            className={`flex h-4 w-4 items-center justify-center rounded-full transition-colors ${isSelected
                                                ? "bg-[#011C2A] text-white"
                                                : "bg-[#E0E0E0] text-transparent"
                                                }`}
                                        >
                                            <Check className="h-2.5 w-2.5 stroke-[3]" />
                                        </span>
                                        <span
                                            className={`text-xs transition-colors ${isSelected
                                                ? "font-medium text-[#011C2A]"
                                                : "text-[#011C2A]/85"
                                                }`}
                                        >
                                            {subject}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Row 4: Message */}
                    <div className="group">
                        <label
                            htmlFor="message"
                            className="block text-xs font-medium text-[#8D8D8D] transition-colors group-focus-within:text-[#011C2A]"
                        >
                            {data.messageLabel}
                        </label>
                        <textarea
                            id="message"
                            rows={2}
                            required
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            placeholder={
                                isConsultation
                                    ? "Tell us about your security needs and preferred time..."
                                    : data.messagePlaceholder
                            }
                            className="mt-2 w-full resize-none border-b border-[#8D8D8D] bg-transparent pb-2 text-sm font-medium text-[#011C2A] placeholder:text-[#8D8D8D] focus:border-[#011C2A] focus:outline-none"
                        />
                    </div>
                </div>

                {/* Submit Action */}
                <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:justify-end">
                    <button
                        type="submit"
                        disabled={status === "submitting"}
                        className="cursor-pointer rounded-md bg-[#011C2A] px-9 py-3.5 text-sm font-medium text-white shadow-md transition-colors hover:bg-[#022a3f] disabled:cursor-not-allowed disabled:opacity-70"
                    >
                        {isConsultation ? "Book Consultation" : data.submitText}
                    </button>
                </div>
            </form>
        </div>
    );
}