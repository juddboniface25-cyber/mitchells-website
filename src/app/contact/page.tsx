import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { restaurant, hours, fmtHour, season } from "@/data/restaurant";
import OpenNow from "@/components/OpenNow";
import PageHead from "@/components/PageHead";
import PointMap from "@/components/PointMap";

export const metadata: Metadata = {
  title: "Contact & Hours",
  description: `${restaurant.address}. Call ${restaurant.phoneDisplay}. Hours, directions by road and by boat, and how to reach the restaurant about parties and bookings.`,
};

export default function ContactPage() {
  return (
    <>
      <PageHead eyebrow="Come see us" title={<>Contact &amp; Hours</>}>
        <div className="mt-7">
          <OpenNow />
        </div>
        <div className="mt-5 flex flex-wrap gap-3">
          <a href={restaurant.phoneHref} className="btn solid">Call to Reserve</a>
          <a href={restaurant.mapsUrl} target="_blank" rel="noopener" className="btn">Directions</a>
          <a href={restaurant.orderOnlineUrl} target="_blank" rel="noopener" className="btn">Order online</a>
          <a href={restaurant.marinaUrl} target="_blank" rel="noopener" className="btn">The marina</a>
        </div>
      </PageHead>

      <section className="wrap grid lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left: the facts. min-w-0 keeps the map from widening the column. */}
        <div className="lg:col-span-5 min-w-0 space-y-6">
          <div className="panel">
            <h2 className="display text-4xl">Where</h2>
            <address className="not-italic serif text-xl mt-4 leading-relaxed">
              {restaurant.streetAddress}
              <br />
              {restaurant.city}, {restaurant.region} {restaurant.postalCode}
            </address>
            <a href={restaurant.phoneHref} className="nav-link text-lg font-bold">{restaurant.phoneDisplay}</a>
            <dl className="mt-3 text-[0.95rem] leading-relaxed">
              <div className="border-t border-line py-4">
                <dt className="font-bold">By road, and parking</dt>
                <dd className="text-ink-soft mt-1">
                  Follow Trading Post Road all the way down the point, through the campground loop, to the pavilion
                  at the end. Parking is on site.
                </dd>
              </div>
              <div className="border-t border-line pt-4">
                <dt className="font-bold">Arriving by water</dt>
                <dd className="text-ink-soft mt-1">Tie up at the marina dock, marker C3, and walk up.</dd>
              </div>
            </dl>
          </div>

          <div className="panel">
            <h2 className="display text-4xl">When</h2>
            <table className="w-full mt-4">
              <tbody>
                {hours.map((d) => (
                  <tr key={d.day} className="border-b border-line">
                    <th scope="row" className="text-left font-bold py-2.5 align-baseline">{d.day}</th>
                    <td className="py-2.5 text-right tabular-nums">
                      {d.h ? `${fmtHour(d.h.open)} – ${fmtHour(d.h.close)}` : <span className="text-smoke">Closed</span>}
                      {d.note && <span className="block text-sm font-bold text-moss">{d.note}</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-sm leading-relaxed text-ink-soft mt-4">
              Open {season.months}; the 2027 season opens {season.opensLabel}. Hours move with the season, the
              weather and the odd holiday, and the kitchen runs later on band nights. The phone is always right.
            </p>
          </div>

          <div className="panel">
            <h2 className="display text-4xl">Follow along</h2>
            <p className="text-[0.95rem] leading-relaxed text-ink-soft mt-3">
              The week&rsquo;s music, festival food windows, rain calls and early closes are posted on Facebook
              first.
            </p>
            <ul className="mt-2 text-sm font-bold">
              <li><a href={restaurant.facebookUrl} target="_blank" rel="noopener" className="nav-link">{restaurant.facebookHandle} on Facebook</a></li>
              <li><a href={restaurant.marinaUrl} target="_blank" rel="noopener" className="nav-link">Mitchell&rsquo;s Point Marina</a></li>
              <li><a href={restaurant.rentalsUrl} target="_blank" rel="noopener" className="nav-link">SML Boat Rentals, same point</a></li>
            </ul>
          </div>
        </div>

        {/* Right: the map, three ways */}
        <div className="lg:col-span-7 min-w-0 space-y-6">
          <figure>
            <div className="mount">
              <div className="frame aspect-[1254/974]">
                <Image src="/img/marina-aerial.jpg" alt="Aerial view of the point at Mitchell's Point Marina, showing the road in, the parking loop, the covered docks and the pavilion at the tip" fill sizes="(min-width:1280px) 700px, (min-width:1024px) 58vw, 100vw" loading="eager" />
              </div>
            </div>
            <figcaption className="text-sm leading-relaxed text-smoke mt-3">
              The point from above: the road and parking loop, the covered slips on the left, the pavilion and gas
              dock at the tip.
            </figcaption>
          </figure>
          <div className="panel tight">
            <p className="eyebrow px-2 pt-2 pb-3">The point, by road and by water</p>
            <div className="inset bg-cream">
              <PointMap />
            </div>
          </div>
          <div className="panel tight">
            <div className="inset aspect-[4/3]">
              <iframe
                title="Map to Mitchell's Restaurant & Pizzeria"
                src={restaurant.mapsEmbed}
                className="block w-full h-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      <section className="wrap mt-16 sm:mt-24">
        <div className="border-y border-ink py-10 sm:py-14 grid md:grid-cols-[1fr_auto] gap-6 items-center">
          <div>
            <p className="eyebrow">Parties, bands, big orders</p>
            <h2 className="display text-4xl sm:text-5xl mt-3">Tell us what you have in mind</h2>
            <p className="text-ink-soft mt-3 max-w-xl leading-relaxed">
              The inquiry form lives on the music page and opens an email straight to the restaurant.
            </p>
          </div>
          <Link href="/events#form" className="btn solid justify-self-start">Open the form</Link>
        </div>
      </section>
    </>
  );
}
