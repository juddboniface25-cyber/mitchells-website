import type { Metadata } from "next";
import Image from "next/image";
import SectionTitle from "@/components/SectionTitle";
import PageHead from "@/components/PageHead";
import BookingForm from "@/components/BookingForm";
import { lineup, lastSeason, type Show } from "@/data/events";
import { restaurant, musicRhythm, performers, happenings, season } from "@/data/restaurant";

export const metadata: Metadata = {
  title: "Live Music & Events",
  description:
    "Live music four nights a week on the pavilion stage at Mitchell's Restaurant & Pizzeria, Smith Mountain Lake: who's playing, which night, what time. Festival on the lawn in July. Booking inquiries welcome.",
};

function ShowTable({ shows }: { shows: Show[] }) {
  return (
    <ul className="border-y border-ink divide-y divide-line">
      {shows.map((s) => (
        <li key={`${s.date ?? s.night}-${s.act}`} className="grid sm:grid-cols-[8rem_1fr_auto] gap-1 sm:gap-6 py-4 items-baseline">
          <span className="eyebrow !text-moss">
            {s.night}
            {s.night && s.date ? " · " : ""}
            {s.date}
          </span>
          <span>
            <span className="display text-3xl">{s.act}</span>
            {s.note && <span className="block text-sm text-smoke">{s.note}</span>}
          </span>
          <span className="display text-xl text-ink-soft tabular-nums">{s.time}</span>
        </li>
      ))}
    </ul>
  );
}

export default function EventsPage() {
  const live = lineup.shows.length > 0;

  return (
    <>
      <PageHead eyebrow={`On the pavilion stage · ${season.months}`} title="Live music">
        <p className="serif text-lg sm:text-xl mt-7 max-w-2xl leading-relaxed">
          Bands and duos from around the lake, four nights a week all season, with the water behind the stage.
          No cover. Grab a table, order a pie, stay through the last set.
        </p>
        <ul className="mt-8 grid sm:grid-cols-4 border-t border-ink sm:border-b">
          {musicRhythm.map((m) => (
            <li
              key={m.night}
              className="flex items-baseline justify-between gap-3 border-b border-line py-3 sm:block sm:border-b-0 sm:py-4 sm:not-first:border-l sm:not-first:pl-5"
            >
              <p className="display text-2xl sm:text-3xl">{m.night}</p>
              <p className="text-sm text-smoke sm:mt-1.5">{m.time}</p>
            </li>
          ))}
        </ul>
      </PageHead>

      {/* This week's lineup, maintained by hand in src/data/events.ts */}
      <section className="band bg-cream border-y border-ink">
        <div className="wrap">
          {live ? (
            <>
              <SectionTitle eyebrow={lineup.label} title="This week" />
              <div className="mt-10">
                <ShowTable shows={lineup.shows} />
              </div>
              <div className="flex flex-wrap gap-3 mt-7">
                <a href={restaurant.phoneHref} className="btn solid">Call to Reserve</a>
                <a href={restaurant.facebookUrl} target="_blank" rel="noopener" className="btn">More on Facebook</a>
              </div>
            </>
          ) : (
            <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
              <div className="mount">
                <div className="frame aspect-[4/3]">
                  <Image src="/img/dock-wizards.jpg" alt="The Dock Wizards in tie-dye with their instruments" fill sizes="(min-width:1024px) 590px, 100vw" />
                </div>
              </div>
              <div>
                <SectionTitle eyebrow="The lineup" title="Back on opening day" />
                <p className="serif text-xl leading-relaxed mt-7">
                  Mitchell&rsquo;s is closed for the winter. Opening day is{" "}
                  <strong className="text-coral-deep">{season.opensLabel}</strong>, and the first lineup of the
                  season will be posted here and on Facebook as soon as it&rsquo;s set.
                </p>
                <p className="text-ink-soft leading-relaxed mt-4">
                  Bands looking for a date next summer: the form at the bottom of this page goes straight to the
                  restaurant.
                </p>
                <div className="flex flex-wrap gap-3 mt-7">
                  <a href={restaurant.facebookUrl} target="_blank" rel="noopener" className="btn solid">Follow on Facebook</a>
                  <a href="#form" className="btn">Ask about a date</a>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* The regulars */}
      <section className="wrap band grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 reveal">
          <SectionTitle eyebrow="On the stage this past season" title="The regulars" />
          <ul className="mt-8 columns-1 min-[420px]:columns-2 gap-8 border-t border-ink">
            {performers.map((p) => (
              <li key={p} className="display text-xl sm:text-2xl break-inside-avoid border-b border-line py-2.5">{p}</li>
            ))}
          </ul>
          <p className="text-ink-soft mt-6 leading-relaxed">
            Folk, rock, blues and country, mostly acoustic on the weeknights, full bands on Friday and Saturday.
          </p>
        </div>
        <div className="lg:col-span-6 grid gap-4 reveal">
          <div className="frame aspect-[3/2]">
            <Image src="/img/annalyse-stage.jpg" alt="Annalyse Marie singing on the stage at Mitchell's" fill sizes="(min-width:1024px) 590px, 100vw" />
          </div>
          <div className="frame aspect-[3/2]">
            <Image src="/img/stage-duo.jpg" alt="A guitarist and a singer on the pavilion stage" fill sizes="(min-width:1024px) 590px, 100vw" />
          </div>
        </div>
      </section>

      {/* A month here */}
      <section className="band on-ink">
        <div className="wrap">
          <SectionTitle eyebrow={lastSeason.label} title="What a month here looks like" />
          <p className="serif text-lg mt-7 text-paper/85 max-w-2xl leading-relaxed">
            The last stretch of the 2026 season, as posted. Next year&rsquo;s calendar will read about like it.
          </p>
          <ul className="mt-10 border-t border-paper/25 lg:columns-2 gap-14">
            {lastSeason.shows.map((s) => (
              <li
                key={`${s.date}-${s.act}`}
                className="break-inside-avoid grid grid-cols-[4rem_1fr] sm:grid-cols-[4.5rem_1fr_auto] gap-x-4 items-baseline border-b border-paper/20 py-3"
              >
                <span className="text-sm font-bold text-leaf tabular-nums">{s.date}</span>
                <span className="display text-xl">{s.act}</span>
                <span className="max-sm:col-start-2 text-sm text-paper/70 tabular-nums">{s.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Beyond the stage */}
      <section className="band bg-cream border-b border-ink">
        <div className="wrap">
          <SectionTitle eyebrow="Beyond the stage" title="The rest of the season" className="reveal" />
          <div className="mount mt-10 sm:mt-14 reveal">
            <div className="frame aspect-[4/3] sm:aspect-[2/1]">
              <Image src="/img/festival-lawn.jpg" alt="A festival crowd in lawn chairs on the grass at the Point, the lake behind" fill sizes="(min-width:1280px) 1232px, 100vw" className="object-[50%_35%]" />
            </div>
          </div>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-8 reveal">
            {happenings.map((c) => (
              <div key={c.title} className="border-t border-ink pt-4">
                <h3 className="display text-2xl sm:text-3xl">{c.title}</h3>
                <p className="text-sm leading-relaxed mt-3 text-ink-soft">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form */}
      <section id="form" className="wrap band !pb-0 grid lg:grid-cols-12 gap-10 lg:gap-14">
        <div className="lg:col-span-5">
          <SectionTitle eyebrow="Bands, parties, big tables" title={<>Want to play at Mitchell&rsquo;s?</>} />
          <p className="serif text-lg mt-7 leading-relaxed">
            Send the details and the restaurant will get back to you. A private party, a big table for a band
            night, or a stack of pizzas for the dock works the same way. The form opens an email to the
            restaurant, so nothing you type goes anywhere else.
          </p>
          <p className="text-ink-soft mt-4">For a table, just call.</p>
          <a href={restaurant.phoneHref} className="btn mt-5">Call to Reserve · {restaurant.phoneDisplay}</a>
        </div>
        <div className="lg:col-span-7">
          <BookingForm />
        </div>
      </section>
    </>
  );
}
