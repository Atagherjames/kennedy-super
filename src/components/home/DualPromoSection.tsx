import Image from "next/image";
import Link from "next/link";
import { StoreBadges } from "@/components/ui/StoreBadges";
import { DUAL_PROMO_DATA } from "@/data/home";

export function DualPromoSection() {
  const { helpulse, watchman } = DUAL_PROMO_DATA;

  return (
    <section className="mx-auto w-full max-w-[1440px] px-3 py-8 sm:px-5 lg:px-6">
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {/* Card 1: Get Helpulse App */}
        <div className="grid grid-cols-1 overflow-hidden rounded-lg bg-[#f3f5f8] sm:grid-cols-12">
          <div className="flex flex-col justify-between p-6 sm:col-span-7">
            <div>
              <h3 className="text-lg font-bold text-slate-900 sm:text-xl">
                {helpulse.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                {helpulse.description}
              </p>
            </div>
            <div className="mt-5">
              <StoreBadges
                googlePlayHref={helpulse.googlePlayHref}
                appStoreHref={helpulse.appStoreHref}
                size="sm"
              />
            </div>
          </div>
          <div className="relative order-first min-h-[200px] sm:order-last sm:col-span-5 sm:min-h-[180px]">
            <Image
              src={helpulse.image}
              alt={helpulse.imageAlt}
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Card 2: Secure what matters */}
        <div className="grid grid-cols-1 overflow-hidden rounded-lg bg-[#f3f5f8] sm:grid-cols-12">
          <div className="flex flex-col justify-between p-6 sm:col-span-7">
            <div>
              <h3 className="text-lg font-bold text-slate-900 sm:text-xl">
                {watchman.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                {watchman.description}
              </p>
            </div>
            <div className="mt-5">
              <Link
                href={watchman.cta.href}
                className="inline-flex items-center justify-center rounded-md bg-[#3b76f6] px-4 py-2 text-xs font-medium text-white shadow-sm transition-colors hover:bg-[#2563eb]"
              >
                {watchman.cta.label}
              </Link>
            </div>
          </div>
          <div className="relative order-first min-h-[200px] sm:order-last sm:col-span-5 sm:min-h-[180px]">
            <Image
              src={watchman.image}
              alt={watchman.imageAlt}
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
