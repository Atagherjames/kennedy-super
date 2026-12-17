import Image from "next/image";
import { NEXT_GEN_DATA } from "@/data/home";

export function NextGenBanner() {
  return (
    <section className="relative my-6 w-full overflow-hidden bg-[#060d1f] py-16 sm:py-20">
      <Image
        src={NEXT_GEN_DATA.image}
        alt="Next generation security operations"
        fill
        quality={95}
        className="object-cover opacity-35"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#040a18]/90 via-[#040a18]/75 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="whitespace-pre-line text-2xl font-bold leading-tight text-white sm:text-4xl">
            {NEXT_GEN_DATA.title}
          </h2>

          <div className="mt-6 flex flex-wrap gap-2">
            {NEXT_GEN_DATA.tags.map((tag) => (
              <span
                key={tag}
                className="rounded border border-white/20 bg-white/10 px-3 py-1.5 text-[11px] font-medium text-slate-200 backdrop-blur-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
