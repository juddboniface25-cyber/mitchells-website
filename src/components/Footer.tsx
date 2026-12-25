import Link from "next/link";
import Image from "next/image";
import { restaurant, hours, fmtHour, season } from "@/data/restaurant";
import { menuMeta } from "@/data/menu";
import DbjCredit from "@/components/DbjCredit";

const pages = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/events", label: "Live music & events" },
  { href: "/contact", label: "Contact & hours" },
  { href: "/events#form", label: "Play here, or book a party" },
];

export default function Footer() {
  return (
    <footer className="on-ink mt-[clamp(4rem,8vw,7rem)] print:hidden">
      {/* The four things people come to the bottom of a page for. */}
      <div className="wrap pt-14 sm:pt-20 pb-12 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
        <div className="flex items-center gap-5 sm:gap-7">
          <Image
            src="/brand/badge.png"
            alt=""
            width={120}
            height={120}
            className="w-20 sm:w-[7.5rem] h-auto shrink-0"
          />
          <div>
            <p className="display text-4xl sm:text-6xl">Meet me at Mitchell&rsquo;s</p>
            <p className="serif italic text-paper/80 mt-2">{restaurant.tagline}</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
          <a href={restaurant.phoneHref} className="btn solid">Call to Reserve</a>
          <a href={restaurant.orderOnlineUrl} target="_blank" rel="noopener" className="btn">Order online</a>
          <a href={restaurant.mapsUrl} target="_blank" rel="noopener" className="btn">Directions</a>
          <a href={restaurant.marinaUrl} target="_blank" rel="noopener" className="btn">The marina</a>
        </div>
      </div>

      <div className="wrap">
        <div className="border-t border-paper/20 py-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <h2 className="eyebrow">Find us</h2>
            <address className="not-italic serif text-lg leading-relaxed mt-3">
              {restaurant.streetAddress}
              <br />
              {restaurant.city}, {restaurant.region} {restaurant.postalCode}
            </address>
            <div className="flex flex-col items-start text-sm font-bold mt-1">
              <a href={restaurant.phoneHref} className="nav-link">{restaurant.phoneDisplay}</a>
              <a href={restaurant.facebookUrl} target="_blank" rel="noopener" className="nav-link">
                {restaurant.facebookHandle} on Facebook
              </a>
            </div>
          </div>

          <div>
            <h2 className="eyebrow">Hours in season</h2>
            <ul className="text-sm text-paper/85 mt-3">
              {hours.map((d) => (
                <li key={d.day} className="flex justify-between gap-4 border-b border-paper/15 py-1.5">
                  <span>{d.day}</span>
                  <span className="tabular-nums">
                    {d.h ? `${fmtHour(d.h.open)} – ${fmtHour(d.h.close)}` : "Closed"}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs leading-relaxed text-paper/65">
              Open {season.months}. Kitchen hours move with the season and the weather; the phone is the sure thing.
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className="eyebrow">Pages</h2>
            <ul className="text-sm mt-1">
              {pages.map((p) => (
                <li key={p.href}>
                  <Link href={p.href} className="nav-link">{p.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      <div className="border-t border-paper/20">
        <div className="wrap py-5 flex flex-col items-start lg:flex-row lg:items-center gap-3 lg:gap-8 justify-between text-xs leading-relaxed text-paper/65">
          <span>© {new Date().getFullYear()} {restaurant.name}. {menuMeta.cardNote}</span>
          <DbjCredit site="mitchells-website" />
        </div>
      </div>
    </footer>
  );
}
