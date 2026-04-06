"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeToggle } from "./theme-toggle";

const links = [
  { href: "/", label: "Home" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/builder", label: "Builder" },
  { href: "/parser", label: "Upload" },
  { href: "/resume-site", label: "Live site" },
  { href: "/ats", label: "Tracker" },
];

export function Nav() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)]/80 bg-[var(--surface)]/85 shadow-sm backdrop-blur-xl">
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-teal-500/40 to-transparent" aria-hidden />
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-2 text-lg font-bold tracking-tight text-[var(--foreground)]"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-cyan-600 text-sm font-bold text-white shadow-md shadow-teal-500/25 transition group-hover:scale-105">
            R
          </span>
          <span className="hidden sm:inline">Resumé Studio</span>
        </Link>
        <nav
          className="hidden flex-1 items-center justify-center gap-0.5 lg:flex"
          aria-label="Primary"
        >
          {links.map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-gradient-to-r from-teal-500/15 to-cyan-500/10 text-[var(--foreground)] ring-1 ring-teal-500/20"
                    : "text-[var(--muted)] hover:bg-[var(--foreground)]/5 hover:text-[var(--foreground)]"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            href="/parser"
            className="hidden rounded-xl bg-gradient-to-r from-teal-600 to-cyan-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-teal-500/20 transition hover:brightness-110 sm:inline-flex"
          >
            Upload
          </Link>
        </div>
      </div>
      <nav
        className="flex gap-1 overflow-x-auto border-t border-[var(--border)]/60 px-4 py-2 lg:hidden"
        aria-label="Mobile"
      >
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className={`shrink-0 rounded-lg px-2.5 py-1.5 text-xs font-medium ${
              pathname === l.href
                ? "bg-teal-500/15 text-[var(--foreground)]"
                : "text-[var(--muted)]"
            }`}
          >
            {l.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
