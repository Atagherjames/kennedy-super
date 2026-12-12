import Link from "next/link";
import type { ActionButton } from "@/types/home";

const VARIANT_CLASSES: Record<ActionButton["variant"], string> = {
  primary:
    "bg-[#3b76f6] text-white hover:bg-[#2563eb] shadow-sm",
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
      className={`inline-flex items-center justify-center rounded-md px-5 py-2.5 text-xs font-medium tracking-wide transition-colors ${VARIANT_CLASSES[variant]} ${className}`}
    >
      {label}
    </Link>
  );
}
