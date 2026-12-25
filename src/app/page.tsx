import Image from "next/image";
import Link from "next/link";
import SectionTitle from "@/components/SectionTitle";
import OpenNow from "@/components/OpenNow";
import Thumb, { type Crop } from "@/components/Thumb";
import { restaurant, madeHere, musicRhythm, performers, happenings, season } from "@/data/restaurant";

/* Margherita and nachos have photos big enough to run large. */
const features = [
  { name: "Mitchell's Margherita", desc: '12" pie, fresh mozzarella, basil and sauce, on the deck with the lake behind it.', img: "/img/margherita.jpg", alt: "Mitchell's margherita pizza on a stand on the deck, the marina behind it" },
  { name: "Nachos Grande", desc: "Tortilla chips under chili, fresh-made pico, lettuce, cheese and sour cream.", img: "/img/nachos.jpg", alt: "Nachos Grande piled with chili, cheese, lettuce, tomato and sour cream" },
];

/* These three only exist as small collage crops, so they stay thumbnails. */
const alsoGood: { name: string; desc: string; crop: Crop }[] = [
  { name: "Wings, five ways", desc: "Classic or boneless, by the 6, 12 or 24. Hot, Mild, BBQ, Sweet Chili, or Hopp'd Up Bourbon.", crop: "wings" },
  { name: "Steak & Cheese Sub", desc: '8" sub, thinly sliced beef, green peppers and onions, provolone.', crop: "steak-sub" },
  { name: "Pizza by the pie", desc: "Hand-tossed, small or large, up to four toppings. Gluten-free crust on the small.", crop: "pepperoni" },
];

const shortlist = [
  ["Mitchell's Burger", "hand-pattied, with a fried egg"],
  ["Fish & Chips", "two cod filets, fries and slaw"],
  ["The Primetime Burger", "8 oz brisket short-rib blend, new"],
  ["Smoked Brisket Plate", "pit-smoked, two sides"],
  ["Crab Cake Plate", "two homemade cakes, two sides"],
];

const facts = [
  ["15", "seasons on the point"],
  ["4", "nights of live music a week"],
  ["50+", "things on the menu"],
];

export default function Home() {
  return (
    <>
      {/* ───────────── Masthead: the hashtag, blown up to page size ───────────── */}
      <section className="grain">
        <div className="wrap pt-8 sm:pt-14">
          <p className="eyebrow">Smith Mountain Lake · Huddleston, Virginia</p>

          <div className="mt-5 grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <h1 className="display !leading-[0.86]">
                <span className="block text-[clamp(2rem,5.6vw,4.25rem)] text-moss">Meet me at</span>
                <span className="block text-[clamp(3.25rem,18vw,11rem)] lg:text-[min(11vw,9rem)]">Mitchell&rsquo;s</span>
              </h1>
              <div className="rule2 left max-w-[14rem] mt-6" />
              <p className="serif text-xl sm:text-2xl mt-6 max-w-xl leading-snug">
                A pizzeria and lake grill at the end of the point at Mitchell&rsquo;s Point Marina. Hand-tossed pies,
                wings five ways, pit-smoked brisket, homemade crab cakes, and live music on the pavilion stage four
                nights a week, May through September. Come by road or come by boat.
              </p>
              <div className="mt-6">
                <OpenNow />
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link href="/menu" className="btn solid max-sm:w-full">See the menu</Link>
                <a href={restaurant.phoneHref} className="btn max-sm:flex-1">Call to Reserve</a>
                <a href={restaurant.orderOnlineUrl} target="_blank" rel="noopener" className="btn max-sm:flex-1">Order online</a>
              </div>
              <div className="mt-2 flex flex-wrap gap-x-6 text-sm font-bold">
                <a href={restaurant.phoneHref} className="nav-link">{restaurant.phoneDisplay}</a>
                <a href={restaurant.mapsUrl} target="_blank" rel="noopener" className="nav-link">Directions</a>
                <a href={restaurant.marinaUrl} target="_blank" rel="noopener" className="nav-link">The marina next door</a>
              </div>
            </div>

            {/* One plate, two sides. Each frame matches its photo's own shape. */}
            <div className="relative grid grid-cols-2 gap-3 self-end lg:col-span-5">
              <div className="mount col-span-2">
                <div className="frame aspect-[800/522]">
                  <Image src="/img/margherita.jpg" alt="Mitchell's margherita pizza on the deck, the marina and lake behind it" fill sizes="(min-width:1280px) 480px, (min-width:1024px) 40vw, 100vw" preload />
                </div>
              </div>
              <div className="mount">
                <div className="frame aspect-[4/3]">
                  <Image src="/img/marina-point.jpg" alt="Docks and boat slips at Mitchell's Point Marina on a clear day" fill sizes="(min-width:1024px) 20vw, 50vw" className="object-bottom" />
                </div>
              </div>
              <div className="mount">
                <div className="frame aspect-[4/3]">
                  <Image src="/img/nachos.jpg" alt="Nachos Grande" fill sizes="(min-width:1024px) 20vw, 50vw" />
                </div>
              </div>
              <Image
                src="/brand/badge.png"
                alt=""
                width={120}
                height={120}
                className="absolute -top-6 right-3 sm:-right-3 sm:-top-9 w-20 sm:w-28 h-auto rotate-[8deg]"
              />
            </div>
          </div>
        </div>

        {/* The owner's aerial, held to the page width so it never upscales. */}
        <figure className="wrap mt-12 sm:mt-16 pb-12 sm:pb-16">
          <div className="mount">
            <div className="frame aspect-[4/3] sm:aspect-[2/1]">
              <Image src="/img/marina-aerial.jpg" alt="Aerial view of the point at Mitchell's Point Marina: the campground loop, the covered docks and the pavilion at the tip, surrounded by the lake" fill sizes="(min-width:1280px) 1232px, 100vw" className="object-[50%_55%]" />
            </div>
          </div>
          <figcaption className="eyebrow mt-4 flex flex-col gap-1 sm:flex-row sm:justify-between">
            <span>{restaurant.addressShort}</span>
            <span>The pavilion at the end of the point</span>
            <span>By water, marker C3</span>
          </figcaption>
        </figure>
      </section>

      {/* ───────────── Made here marquee ───────────── */}
      <section aria-label="Made in house" className="on-ink py-4">
        <div className="marquee" aria-hidden="true">
          <div>
            {[...madeHere, ...madeHere].map((m, i) => (
              <span key={i} className="display text-2xl sm:text-3xl pl-8 flex items-center gap-8">
                {m}
                <span className="inline-block h-2 w-2 rounded-full bg-leaf" />
              </span>
            ))}
          </div>
        </div>
        <p className="sr-only">Made in house: {madeHere.join(", ")}.</p>
      </section>

      {/* ───────────── The pitch ───────────── */}
      <section className="wrap band grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5 reveal">
          <SectionTitle eyebrow="A summer place" title="Pizza night, on the water." />
          <p className="serif text-lg leading-relaxed mt-7">
            Mitchell&rsquo;s sits at the tip of the point at Mitchell&rsquo;s Point Marina: a covered pavilion with
            the lake on three sides, a tiki bar, a stage, and a dock to tie up to. The dough is hand-tossed, the
            burgers are hand-pattied, the brisket is pit-smoked and the crab cakes are made here.
          </p>
          <p className="serif text-lg leading-relaxed mt-4">
            The season runs {season.months}, and most nights of the week somebody is playing on the stage. Come
            by road off Trading Post Road, or come by boat.
          </p>
          <ul className="mt-8 border-t border-ink">
            {facts.map(([n, what]) => (
              <li key={what} className="flex items-baseline gap-5 border-b border-line py-3">
                <span className="display text-4xl text-moss w-16">{n}</span>
                <span className="font-bold">{what}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-7 grid grid-cols-2 gap-3 sm:gap-4 reveal">
          <div className="frame col-span-2 aspect-[16/10]">
            <Image src="/img/festival-lawn.jpg" alt="A crowd in lawn chairs on the grass at the Point, tents up and the lake behind, during a festival" fill sizes="(min-width:1024px) 700px, 100vw" className="object-[50%_20%]" />
          </div>
          <div className="frame aspect-[4/3]">
            <Image src="/img/stage-duo.jpg" alt="A guitarist and a singer on the pavilion stage at Mitchell's" fill sizes="(min-width:1024px) 350px, 50vw" />
          </div>
          <div className="frame aspect-[4/3]">
            <Image src="/img/sunset-docks.jpg" alt="Sunset over the lake from the marina, kayaks stacked by the dock" fill sizes="(min-width:1024px) 350px, 50vw" className="object-top" />
          </div>
        </div>
      </section>

      {/* ───────────── Favorites ───────────── */}
      <section className="band bg-cream border-y border-ink">
        <div className="wrap">
          <SectionTitle eyebrow="Off the 2026 menu" title="What people order twice" className="reveal" />

          <ul className="mt-10 sm:mt-14 grid md:grid-cols-2 gap-x-8 gap-y-10">
            {features.map((f) => (
              <li key={f.name} className="reveal group">
                <div className="mount">
                  <div className="frame aspect-[3/2]">
                    <Image src={f.img} alt={f.alt} fill sizes="(min-width:1280px) 590px, (min-width:768px) 50vw, 100vw" className="transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.02]" />
                  </div>
                </div>
                <h3 className="display text-3xl sm:text-4xl mt-5 flex flex-wrap items-center gap-3">
                  {f.name} <span className="stamp green">Favorite</span>
                </h3>
                <p className="text-ink-soft mt-2 leading-relaxed max-w-md">{f.desc}</p>
              </li>
            ))}
          </ul>

          <ul className="mt-12 border-t border-ink pt-8 grid lg:grid-cols-3 gap-8 reveal">
            {alsoGood.map((f) => (
              <li key={f.name} className="flex gap-5">
                <Thumb name={f.crop} width={112} />
                <div>
                  <h3 className="display text-2xl">{f.name}</h3>
                  <p className="text-sm text-ink-soft mt-2 leading-relaxed">{f.desc}</p>
                </div>
              </li>
            ))}
          </ul>

          {/* The rest of the shortlist, set like the chalkboard by the bar. */}
          <div className="panel on-ink mt-12 grid gap-8 lg:grid-cols-[1fr_2fr] reveal">
            <div className="flex flex-col items-start justify-between gap-6">
              <h3 className="display text-4xl">Also on the shortlist</h3>
              <Link href="/menu" className="btn">Full menu, with prices</Link>
            </div>
            <ul className="sm:columns-2 gap-10">
              {shortlist.map(([n, d]) => (
                <li key={n} className="break-inside-avoid border-b border-paper/20 py-3">
                  <span className="display text-2xl block">{n}</span>
                  <span className="block text-sm text-paper/70 mt-1">{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ───────────── Three places to be ───────────── */}
      <section id="rooms" className="wrap band">
        <SectionTitle eyebrow="Three places to spend an evening" title="The pavilion, the stage, the dock" className="reveal max-w-3xl" />
        <div className="mt-10 sm:mt-14 grid gap-10 lg:gap-8 lg:grid-cols-[1.45fr_1fr_1fr]">
          <article className="reveal">
            <div className="frame aspect-[4/3] lg:aspect-auto lg:h-80">
              <Image src="/img/crew-porch.jpg" alt="The Mitchell's crew on the covered pavilion in front of the sign wall" fill sizes="(min-width:1024px) 520px, 100vw" className="object-[50%_35%]" />
            </div>
            <p className="eyebrow mt-5">Under the roof</p>
            <h3 className="display text-4xl mt-1">The pavilion</h3>
            <p className="leading-relaxed mt-3 text-ink-soft max-w-md">
              Covered seating at the end of the point with water on three sides, a tiki bar, and a wall of signs
              collected over fifteen seasons. Kids&rsquo; menu, 12 and under.
            </p>
          </article>
          <article className="reveal">
            <div className="frame aspect-[4/3] lg:aspect-auto lg:h-80">
              <Image src="/img/dock-wizards.jpg" alt="The Dock Wizards in tie-dye with their instruments" fill sizes="(min-width:1024px) 360px, 100vw" className="object-[45%_50%]" />
            </div>
            <p className="eyebrow mt-5">Thursday to Sunday</p>
            <h3 className="display text-4xl mt-1">The stage</h3>
            <p className="leading-relaxed mt-3 text-ink-soft max-w-md">
              Local bands and duos all season: the Dock Wizards on Fridays, Sunday afternoons with Annalyse or JD
              Ross, and a festival on the lawn in July. The lineup is posted each week.
            </p>
          </article>
          <article className="reveal">
            <div className="frame aspect-[4/3] lg:aspect-auto lg:h-80">
              <Image src="/img/sunset-lake.jpg" alt="Sunset over Smith Mountain Lake from the marina" fill sizes="(min-width:1024px) 360px, 100vw" className="object-[40%_20%]" />
            </div>
            <p className="eyebrow mt-5">By water</p>
            <h3 className="display text-4xl mt-1">The dock</h3>
            <p className="leading-relaxed mt-3 text-ink-soft max-w-md">
              Tie up at the marina dock and walk straight up to the pavilion. The marina runs the gas dock, boat
              rentals and striper charters from the same point, so a lake day and dinner are one stop.
            </p>
          </article>
        </div>
      </section>

      {/* ───────────── Music ───────────── */}
      <section id="music" className="band on-ink">
        <div className="wrap grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <div className="frame aspect-[8/5] lg:aspect-[5/4] reveal">
            <Image src="/img/annalyse-stage.jpg" alt="Annalyse Marie singing at the microphone on the stage at Mitchell's" fill sizes="(min-width:1024px) 590px, 100vw" className="object-[55%_50%]" />
          </div>
          <div className="reveal">
            <SectionTitle eyebrow="Four nights a week, all season" title="Live music on the point" />
            <ul className="mt-7 border-t border-paper/25">
              {musicRhythm.map((m) => (
                <li key={m.night} className="flex items-baseline justify-between gap-4 border-b border-paper/25 py-2.5">
                  <span className="display text-2xl">{m.night}</span>
                  <span className="tabular-nums text-paper/80">{m.time}</span>
                </li>
              ))}
            </ul>
            <p className="serif text-lg mt-6 text-paper/85 leading-relaxed">
              On the stage this past season: {performers.slice(0, 8).join(", ")} and more.
            </p>
            <p className="text-sm mt-3 text-paper/70 leading-relaxed">
              The week&rsquo;s lineup is posted on Facebook and on the music page here. Rain moves it, and the page
              says so first.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/events" className="btn solid">The lineup</Link>
              <a href={restaurant.facebookUrl} target="_blank" rel="noopener" className="btn">This week on Facebook</a>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── A season on the point ───────────── */}
      <section id="season" className="band bg-cream border-b border-ink">
        <div className="wrap">
          <SectionTitle eyebrow={`Open ${season.months}`} title="What a season looks like" className="reveal" />
          <div className="ledger mt-10 sm:mt-14 md:grid-cols-2 lg:grid-cols-4 reveal">
            {happenings.map((c) => (
              <div key={c.title} className="bg-paper p-6">
                <h3 className="display text-2xl sm:text-3xl">{c.title}</h3>
                <p className="text-sm leading-relaxed mt-3 text-ink-soft">{c.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/events" className="btn solid">Music &amp; events</Link>
            <Link href="/events#form" className="btn">Book a party or play a date</Link>
          </div>
        </div>
      </section>

      {/* ───────────── Come by boat ───────────── */}
      <section id="marina" className="wrap band !pb-0 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="mount lg:col-span-7 reveal">
          <div className="frame aspect-[16/9]">
            <Image src="/img/marina-point.jpg" alt="Boat slips and the gas dock at Mitchell's Point Marina" fill sizes="(min-width:1024px) 700px, 100vw" className="object-bottom" />
          </div>
        </div>
        <div className="lg:col-span-5 reveal">
          <SectionTitle eyebrow="Mitchell's Point Marina, next door" title="Float all day, then eat" />
          <p className="serif text-lg leading-relaxed mt-7">
            The restaurant shares the point with the marina: tritoon and deck boat rentals, kayaks and paddleboards,
            a gas dock, and striper charters with a captain who knows the creek. Rent in the morning, tie up for
            lunch, stay for the band.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={restaurant.marinaUrl} target="_blank" rel="noopener" className="btn solid">Visit the marina</a>
            <a href={restaurant.rentalsUrl} target="_blank" rel="noopener" className="btn">Boat rentals</a>
            <a href={restaurant.mapsUrl} target="_blank" rel="noopener" className="btn">Directions</a>
          </div>
        </div>
      </section>
    </>
  );
}
