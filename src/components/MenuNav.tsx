"use client";

import { useEffect, useRef, useState } from "react";

type Group = { id: string; label: string; sections: { id: string; title: string }[] };

/* Heights here (3.25rem on phones, 5.75rem up) are --menu-bar in globals.css. */
export default function MenuNav({ groups }: { groups: Group[] }) {
  const [active, setActive] = useState<string>(groups[0]?.id);
  const strip = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const els = groups.map((g) => document.getElementById(g.id)).filter(Boolean) as HTMLElement[];
    if (!els.length || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [groups]);

  // On a phone the strip is wider than the screen: slide the current tab into
  // view. Moves the strip only, never the page.
  useEffect(() => {
    const el = strip.current;
    const tab = el?.querySelector<HTMLElement>("[aria-current]");
    if (el && tab) el.scrollTo({ left: tab.offsetLeft - 16 });
  }, [active]);

  const current = groups.find((g) => g.id === active) ?? groups[0];

  return (
    <nav
      aria-label="Menu sections"
      className="sticky top-[var(--head)] z-30 h-[var(--menu-bar)] bg-paper border-y border-ink print:hidden"
    >
      <div className="wrap max-sm:px-0">
        <div
          ref={strip}
          className="relative flex gap-6 overflow-x-auto max-sm:px-4 [scrollbar-width:none] motion-safe:scroll-smooth"
        >
          {groups.map((g) => (
            <a
              key={g.id}
              href={`#${g.id}`}
              aria-current={g.id === active ? "true" : undefined}
              className={`display text-xl sm:text-2xl inline-flex h-12 shrink-0 items-center whitespace-nowrap border-b-[3px] outline-offset-[-3px] transition-colors ${
                g.id === active ? "border-leaf text-ink" : "border-transparent text-smoke hover:text-ink"
              }`}
            >
              {g.label}
            </a>
          ))}
        </div>
        {/* Second tier only where there is height to spare. */}
        <div className="hidden sm:flex gap-5 overflow-x-auto [scrollbar-width:none] text-[0.72rem] font-bold tracking-[0.1em] uppercase text-smoke">
          {current.sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="inline-flex h-10 items-center whitespace-nowrap outline-offset-[-3px] transition-colors hover:text-moss"
            >
              {s.title}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
