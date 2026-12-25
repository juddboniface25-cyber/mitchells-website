"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { restaurant } from "@/data/restaurant";
import OpenNow from "./OpenNow";

const nav = [
  { href: "/menu", label: "Menu" },
  { href: "/events", label: "Music" },
  { href: "/contact", label: "Contact" },
];

/* Heights here (44 + 56 + 1 on phones, 36 + 80 + 1 up) are --head in globals.css. */
export default function Header() {
  const path = usePathname();

  return (
    <header className="sticky top-0 z-40 bg-paper border-b border-ink print:hidden">
      {/* Ticker strip: the facts a customer wants before anything else. */}
      <div className="on-ink text-[0.7rem] font-bold tracking-[0.1em] sm:tracking-[0.14em] uppercase">
        <div className="wrap h-11 sm:h-9 flex items-center justify-between gap-4">
          <span className="truncate">
            {restaurant.streetAddress}
            <span className="hidden sm:inline">, {restaurant.city}</span>
          </span>
          <span className="hidden md:block whitespace-nowrap">
            <OpenNow compact />
          </span>
          <a
            href={restaurant.phoneHref}
            className="inline-flex h-full items-center whitespace-nowrap transition-colors hover:text-leaf"
          >
            {restaurant.phoneDisplay}
          </a>
        </div>
      </div>

      <div className="wrap flex items-center justify-between gap-3 h-14 sm:h-20">
        <Link href="/" className="flex min-h-11 items-center gap-2 sm:gap-3 group" aria-label="Mitchell's home">
          <Image
            src="/brand/badge.png"
            alt=""
            width={48}
            height={48}
            loading="eager"
            className="h-9 w-9 sm:h-12 sm:w-12 max-[359px]:hidden transition-transform duration-200 group-hover:-rotate-6"
          />
          <span className="display text-xl sm:text-3xl tracking-wide whitespace-nowrap">Mitchell&rsquo;s</span>
          <span className="hidden xl:block eyebrow border-l border-line pl-3">
            Restaurant &amp; Pizzeria · Smith Mountain Lake
          </span>
        </Link>

        <nav
          aria-label="Primary"
          className="flex items-center sm:gap-3 text-[0.75rem] sm:text-sm tracking-[0.04em] sm:tracking-[0.08em] uppercase font-bold whitespace-nowrap"
        >
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={path === n.href ? "page" : undefined}
              className="nav-link [--px:0.375rem]"
            >
              {n.label}
            </Link>
          ))}
          <a
            href={restaurant.marinaUrl}
            target="_blank"
            rel="noopener"
            className="nav-link [--px:0.375rem] max-md:hidden text-smoke"
          >
            Marina
          </a>
          <a
            href={restaurant.orderOnlineUrl}
            target="_blank"
            rel="noopener"
            className="btn solid max-sm:hidden ml-2"
          >
            Order online
          </a>
        </nav>
      </div>
    </header>
  );
}
