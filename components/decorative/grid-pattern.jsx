"use client";

import { useId } from "react";

export function GridPattern({ className = "" }) {
  const uid = useId().replace(/:/g, "");
  const patternId = `grid-${uid}`;

  return (
    <svg
      className={`pointer-events-none absolute inset-0 h-full w-full text-[var(--foreground)]/[0.04] dark:text-white/[0.06] ${className}`}
      aria-hidden
    >
      <defs>
        <pattern
          id={patternId}
          width="32"
          height="32"
          patternUnits="userSpaceOnUse"
        >
          <path d="M 32 0 L 0 0 0 32" fill="none" stroke="currentColor" strokeWidth="0.5" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
}
