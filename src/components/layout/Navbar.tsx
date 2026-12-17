"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe, HelpCircle, X } from "lucide-react";
import { NAV_LINKS } from "@/data/site";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-100 bg-header-bg">
      <div className="flex h-14 w-full items-center justify-between px-4 sm:px-6 lg:px-10">
        {/* Left logo on mobile / spacer on desktop */}
        <div className="flex items-center lg:w-20">
          <Link href="/" className="flex items-center lg:hidden">
            <Image
              src="/images/logo.png"
              alt="Kennedy Group"
              width={90}
              height={36}
              className="h-8 w-auto object-contain"
              priority
            />
          </Link>
        </div>

        {/* Centered Desktop Nav */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-4 lg:flex"
        >
          {NAV_LINKS.map((item) => {
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 py-1.5 text-sm font-medium transition-colors hover:text-nav-hover-link ${isActive
                  ? "border-b-2 border-nav-active-border text-nav-active-link"
                  : "border-b-2 border-transparent text-nav-link"
                  }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Utility Icons & Mobile Menu Button */}
        <div className="flex items-center justify-end gap-2 lg:w-20">
          <Link
            href="/contact"
            aria-label="Help and support"
            className="hidden rounded-full p-1.5 text-nav-link transition-colors hover:bg-slate-100 hover:text-nav-hover-link lg:inline-flex"
          >
            <HelpCircle className="h-[18px] w-[18px]" strokeWidth={1.75} />
          </Link>
          <button
            type="button"
            aria-label="Select language"
            className="hidden cursor-pointer rounded-full p-1.5 text-nav-link transition-colors hover:bg-slate-100 hover:text-nav-hover-link lg:inline-flex"
          >
            <Globe className="h-[18px] w-[18px]" strokeWidth={1.75} />
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="inline-flex cursor-pointer items-center justify-center rounded-md bg-[#5E6168] px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#4b4e54] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : "Menu"}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="absolute inset-x-0 top-full bg-white px-4 py-3 shadow-md lg:hidden">
          <nav className="flex flex-col gap-2">
            {NAV_LINKS.map((item) => {
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${isActive
                    ? "bg-slate-50 text-nav-active-link"
                    : "text-nav-link hover:bg-slate-50 hover:text-nav-hover-link"
                    }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}