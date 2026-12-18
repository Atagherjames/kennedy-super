"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail, MapPin, Phone } from "lucide-react";
import {
  COMPANY_LINKS,
  CONTACT_ITEMS,
  LEGAL_LINKS,
  QUICK_LINKS,
} from "@/data/site";
import type { ContactItem, FooterLink } from "@/types/home";

const HIDDEN_FOOTER_ROUTES = ["/helpulse"];
const SNAP_ROUTES = ["/watchman", "/secure-tribe"];

function ContactIcon({ icon }: { icon: ContactItem["icon"] }) {
  switch (icon) {
    case "phone":
      return <Phone className="h-4 w-4 shrink-0 fill-white text-white" />;
    case "email":
      return <Mail className="h-4 w-4 shrink-0 fill-white text-[#011C2A]" />;
    case "location":
      return <MapPin className="h-4 w-4 shrink-0 fill-white text-[#011C2A]" />;
    default:
      return null;
  }
}

function FooterLinkColumn({
  title,
  links,
  className = "",
}: {
  title: string;
  links: FooterLink[];
  className?: string;
}) {
  return (
    <div className={className}>
      <h3 className="text-sm font-semibold text-white">{title}</h3>
      <ul className="mt-5 space-y-4">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="text-sm text-slate-200 transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  const pathname = usePathname();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  if (HIDDEN_FOOTER_ROUTES.includes(pathname)) {
    return null;
  }

  const isSnapPage = SNAP_ROUTES.includes(pathname);

  function handleSubscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  }

  return (
    <footer
      className={`relative z-[60] hidden bg-footer-bg text-slate-200 md:block ${isSnapPage ? "lg:snap-end" : ""
        }`}
    >
      <div className="mx-auto max-w-7xl px-4 pt-12 pb-10 sm:px-6 lg:px-8">
        {/* Top Company Logo on the Left */}
        <div className="mb-8 flex items-center">
          <Link href="/" className="inline-flex items-center">
            <Image
              src="/images/logo.png"
              alt="Kennedy Group"
              width={140}
              height={56}
              className="h-11 w-auto object-contain"
            />
          </Link>
        </div>

        <div className="border-t-[0.94px] border-footer-divider pt-8">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
            {/* Reach us */}
            <div className="lg:col-span-3">
              <h3 className="text-sm font-semibold text-white">Reach us</h3>
              <ul className="mt-5 space-y-4">
                {CONTACT_ITEMS.map((item) => (
                  <li key={item.id} className="flex items-center gap-3 text-sm">
                    <ContactIcon icon={item.icon} />
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-slate-200 transition-colors hover:text-white"
                      >
                        {item.text}
                      </a>
                    ) : (
                      <span className="text-slate-200">{item.text}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <FooterLinkColumn
              title="Company"
              links={COMPANY_LINKS}
              className="lg:col-span-2"
            />

            <FooterLinkColumn
              title="Legal"
              links={LEGAL_LINKS}
              className="lg:col-span-2"
            />

            <FooterLinkColumn
              title="Quick Links"
              links={QUICK_LINKS}
              className="lg:col-span-2"
            />

            {/* Join Our Newsletter */}
            <div className="sm:col-span-2 lg:col-span-3">
              <div className="rounded-lg bg-footer-newsletter-bg p-5">
                <h3 className="text-sm font-semibold text-white">
                  Join Our Newsletter
                </h3>

                <form
                  onSubmit={handleSubscribe}
                  className="mt-4 flex overflow-hidden rounded-sm"
                >
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (subscribed) setSubscribed(false);
                    }}
                    placeholder="Your email address"
                    aria-label="Your email address"
                    className="min-w-0 flex-1 bg-white px-3 py-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="shrink-0 bg-[#0B4DB3] px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#093e91]"
                  >
                    Subscribe
                  </button>
                </form>

                {subscribed ? (
                  <p className="mt-3 text-xs text-emerald-400">
                    Thanks for subscribing!
                  </p>
                ) : (
                  <p className="mt-4 text-[11px] leading-relaxed text-footer-newsletter-note">
                    - Will send you weekly updates for your better tool
                    management.
                  </p>
                )}
              </div>
            </div>
          </div>

          <p className="mt-14 text-center text-xs text-footer-copyright">
            &copy; 2026 Kennedy Group Co. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}