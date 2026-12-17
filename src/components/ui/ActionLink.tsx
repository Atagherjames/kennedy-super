import Link from "next/link";
import type { ActionButton } from "@/types/home";

const VARIANT_CLASSES: Record<ActionButton["variant"], string> = {
  primary:
    "bg-[#3E6AE1] text-white hover:bg-[#3459c4] shadow-sm",
  secondary:
    "bg-slate-100 text-slate-900 hover:bg-slate-200",
  dark:
    "bg-[#14171c] text-white hover:bg-slate-800 shadow-sm",
  light:
    "bg-white text-slate-900 border border-slate-200 hover:bg-slate-50 shadow-sm",
};

interface ActionLinkProps extends ActionButton {
  className?: string;
}

export function ActionLink({
  label,
  href,
  variant,
  className = "",
}: ActionLinkProps) {
  return (
    <Link
      href={href}
      className={`inline-flex h-[40px] min-h-[40px] w-full sm:w-[200px] items-center justify-center rounded-[4px] pt-[8.09px] pr-[4px] pb-[8.91px] pl-[4px] text-xs font-medium tracking-wide transition-colors ${VARIANT_CLASSES[variant]} ${className}`}
    >
      {label}
    </Link>
  );
}