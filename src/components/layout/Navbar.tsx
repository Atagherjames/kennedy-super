"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { NAV_LINKS } from "@/data/site";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-100 bg-header-bg">
      <div className="flex h-16 w-full items-center justify-between px-4 sm:px-6 lg:px-10">
        {/* Logo (Mobile & Desktop) */}
        <div className="flex items-center lg:w-48">
          <Link href="/" className="flex items-center">
            <Image
              src="/images/logo.png"
              alt="Kennedy Group"
              width={120}
              height={48}
              className="h-9 w-auto object-contain lg:h-11"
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

        {/* Right CTA Button (Desktop) & Mobile Menu Button */}
        <div className="flex items-center justify-end gap-2 lg:w-48">
          <Link
            href="/contact?type=consultation"
            className="hidden h-9 items-center justify-center rounded-md bg-black px-4 text-sm font-medium whitespace-nowrap text-white transition-colors hover:bg-slate-800 lg:inline-flex"
          >
            Book Consultation
          </Link>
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