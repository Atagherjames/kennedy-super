"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

interface CarouselArrowProps {
  direction: "prev" | "next";
  onClick: () => void;
  disabled?: boolean;
  className?: string;
}

export function CarouselArrow({
  direction,
  onClick,
  disabled,
  className = "",
}: CarouselArrowProps) {
  const Icon = direction === "prev" ? ChevronLeft : ChevronRight;
  const label = direction === "prev" ? "Previous slide" : "Next slide";

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className={`flex h-9 w-9 items-center justify-center rounded-md bg-white/90 text-slate-800 shadow-md backdrop-blur-sm transition hover:bg-white disabled:opacity-40 cursor-pointer ${className}`}
    >
      <Icon className="h-4 w-4" />
    </button>
  );
}

interface CarouselDotsProps {
  count: number;
  selectedIndex: number;
  onSelect: (index: number) => void;
  variant?: "light" | "dark";
  className?: string;
}

export function CarouselDots({
  count,
  selectedIndex,
  onSelect,
  variant = "dark",
  className = "",
}: CarouselDotsProps) {
  if (count <= 1) return null;

  return (
    <div className={`flex items-center justify-center gap-1.5 ${className}`}>
      {Array.from({ length: count }).map((_, index) => {
        const isActive = index === selectedIndex;
        const activeColor =
          variant === "light" ? "bg-white" : "bg-slate-900";
        const inactiveColor =
          variant === "light"
            ? "bg-white/45 hover:bg-white/75"
            : "bg-slate-300 hover:bg-slate-400";

        return (
          <button
            key={index}
            type="button"
            onClick={() => onSelect(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`h-2 w-2 rounded-full transition-all cursor-pointer ${
              isActive ? `${activeColor} scale-110` : inactiveColor
            }`}
          />
        );
      })}
    </div>
  );
}
