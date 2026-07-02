"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useShortlist } from "@/lib/shortlist-context";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/search", label: "Search" },
  { href: "/design", label: "Design Studio" },
];

export default function Header() {
  const pathname = usePathname();
  const { items } = useShortlist();

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-baseline gap-2">
          <span className="text-lg font-semibold tracking-tight text-neutral-900">
            Adornia
          </span>
          <span className="text-xs text-amber-700">by Esha</span>
        </Link>
        <nav className="hidden gap-8 text-sm font-medium text-neutral-600 sm:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={
                pathname === link.href
                  ? "text-neutral-900"
                  : "hover:text-neutral-900"
              }
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/shortlist"
          className="relative rounded-full border border-neutral-300 px-4 py-2 text-sm font-medium text-neutral-800 hover:border-neutral-500"
        >
          Shortlist
          {items.length > 0 && (
            <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-amber-600 text-xs text-white">
              {items.length}
            </span>
          )}
        </Link>
      </div>
      <nav className="flex gap-6 border-t border-neutral-100 px-6 py-2 text-sm font-medium text-neutral-600 sm:hidden">
        {NAV_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={pathname === link.href ? "text-neutral-900" : ""}
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
