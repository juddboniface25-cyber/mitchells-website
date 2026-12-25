import type { Metadata } from "next";
import Image from "next/image";
import { menuGroups, menuMeta, pizzaTable, type Section, type Item } from "@/data/menu";
import { restaurant, season, hoursShort } from "@/data/restaurant";
import Stamp from "@/components/Stamp";
import MenuNav from "@/components/MenuNav";
import PageHead from "@/components/PageHead";
import PrintButton from "@/components/PrintButton";
import Thumb, { type Crop } from "@/components/Thumb";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Hand-tossed pizza, calzones and stromboli, wings five ways, hand-pattied burgers, smoked brisket, crab cakes, salads and dinner plates at Mitchell's Restaurant & Pizzeria, Smith Mountain Lake.",
};

const anchor = "scroll-mt-[var(--menu-bar)]";

function Row({ item }: { item: Item }) {
  return (
    <li className="py-3.5">
      <div className="leader">
        <span className="display text-xl sm:text-2xl tracking-wide flex items-center gap-x-2.5 gap-y-1 flex-wrap">
          {item.name}
          {item.tags?.map((t) => <Stamp key={t} tag={t} />)}
        </span>
        {item.price && (
          <>
            <span className="dots" aria-hidden="true" />
            <span className="display text-lg sm:text-xl tabular-nums whitespace-nowrap text-moss">{item.price}</span>
          </>
        )}
      </div>
      {item.desc && <p className="text-[0.95rem] leading-relaxed text-ink-soft mt-1 max-w-xl">{item.desc}</p>}
    </li>
  );
}

function SectionHead({ title }: { title: string }) {
  return (
    <>
      <h3 className="display text-4xl sm:text-5xl">{title}</h3>
      <div className="mt-3 h-[3px] w-24 bg-leaf print:hidden" />
    </>
  );
}

function SectionBlock({ s }: { s: Section }) {
  return (
    <section id={s.id} className={anchor}>
      <SectionHead title={s.title} />
      {s.note && <p className="text-sm text-smoke mt-4">{s.note}</p>}
      {s.items && <ul className="mt-3 divide-y divide-line">{s.items.map((it) => <Row key={it.name} item={it} />)}</ul>}
      {s.inline && (
        <ul className="mt-4 sm:columns-2 gap-10">
          {s.inline.split(" · ").map((x) => (
            <li key={x} className="display text-xl tracking-wide break-inside-avoid border-b border-line py-2.5">{x}</li>
          ))}
        </ul>
      )}
      {s.inlineNote && <p className="text-sm text-moss font-bold mt-4">{s.inlineNote}</p>}
      {s.footer && <p className="text-sm font-bold text-coral-deep mt-4">{s.footer}</p>}
    </section>
  );
}

function PizzaTable() {
  return (
    <section id="pizza-table" className={anchor}>
      <SectionHead title="By the pie" />
      <table className="w-full mt-4 text-left">
        <thead>
          <tr className="text-xs font-bold tracking-[0.1em] uppercase text-smoke">
            <th scope="col" className="py-2"><span className="sr-only">Pizza</span></th>
            <th scope="col" className="py-2 w-20 sm:w-24 text-right font-bold">Small</th>
            <th scope="col" className="py-2 w-20 sm:w-24 text-right font-bold">Large</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line border-t border-ink">
          {pizzaTable.rows.map((r) => (
            <tr key={r.name}>
              <th scope="row" className="py-3 display text-xl sm:text-2xl tracking-wide font-medium">{r.name}</th>
              <td className="py-3 text-right display text-lg sm:text-xl tabular-nums text-moss">{r.small}</td>
              <td className="py-3 text-right display text-lg sm:text-xl tabular-nums text-moss">{r.large}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="text-sm font-bold text-coral-deep mt-4">{pizzaTable.glutenFree}</p>
      <p className="text-[0.95rem] leading-relaxed text-ink-soft mt-2">Toppings: {pizzaTable.toppings}</p>
    </section>
  );
}

/* `photos` run the width of the column; `crops` are the small collage cuts. */
const groupArt: Record<string, { photos?: { src: string; alt: string; pos?: string }[]; crops?: Crop[] }> = {
  starters: {
    photos: [{ src: "/img/nachos.jpg", alt: "Nachos Grande" }],
    crops: ["wings"],
  },
  pizza: {
    photos: [{ src: "/img/margherita.jpg", alt: "Mitchell's margherita pizza on the deck" }],
    crops: ["pizzas", "pepperoni"],
  },
  sandwiches: { crops: ["steak-sub"] },
  plates: {
    photos: [
      { src: "/img/crew-porch.jpg", alt: "The Mitchell's crew on the pavilion", pos: "object-[50%_35%]" },
      { src: "/img/sunset-docks.jpg", alt: "Sunset from the marina dock", pos: "object-top" },
    ],
  },
};

export default function MenuPage() {
  return (
    <>
      <div className="print:hidden">
      <PageHead eyebrow={`The printed menu · ${menuMeta.printedSeason}`} title="Menu">
        <p className="serif text-lg sm:text-xl mt-7 max-w-2xl leading-relaxed">
          Lunch and dinner from 11, every day but Tuesday, {season.months}. Prices are the printed prices and can
          move with the season. Gluten-free crust on any small pizza. Specials and the festival food window are
          posted on{" "}
          <a href={restaurant.facebookUrl} target="_blank" rel="noopener" className="underline-run">Facebook</a>.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href={restaurant.orderOnlineUrl} target="_blank" rel="noopener" className="btn solid">Order online for pickup</a>
          <a href={restaurant.phoneHref} className="btn">Call in an order · {restaurant.phoneDisplay}</a>
          <PrintButton />
        </div>
      </PageHead>
      </div>

      {/* Paper only: the masthead the printed sheet needs. */}
      <div className="hidden print:block border-b-2 border-black pb-2 mb-4">
        <p className="display text-3xl">{restaurant.name}</p>
        <p className="text-xs mt-1">
          {restaurant.address} · {restaurant.phoneDisplay} · {menuMeta.printedSeason} menu
        </p>
        <p className="text-xs">Open {season.months}: {hoursShort}</p>
      </div>

      <MenuNav
        groups={menuGroups.map((g) => ({
          id: g.id,
          label: g.label,
          sections: [
            ...(g.id === "pizza" ? [{ id: "pizza-table", title: "By the pie" }] : []),
            ...g.sections.map((s) => ({ id: s.id, title: s.title })),
          ],
        }))}
      />

      <div className="menu-sheet">
        {menuGroups.map((g, gi) => {
          const art = groupArt[g.id];
          return (
            <section key={g.id} id={g.id} className={`scroll-mt-5 ${gi % 2 === 1 ? "bg-cream border-y border-ink" : ""}`}>
              <div className="wrap py-14 sm:py-20 print:py-0">
                <div className="menu-group grid lg:grid-cols-[1fr_2fr] gap-10 lg:gap-16">
                  <div className="lg:sticky lg:top-[calc(var(--head)+var(--menu-bar)+2rem)] self-start print:static">
                    <h2 className="display text-5xl sm:text-6xl">{g.label}</h2>
                    <p className="serif italic text-smoke mt-3">{g.sub}</p>
                    {art && (
                      <div className="mt-7 grid gap-4 sm:max-lg:grid-cols-2 print:hidden">
                        {art.photos?.map((p) => (
                          <div key={p.src} className="mount">
                            <div className="frame aspect-[3/2]">
                              <Image src={p.src} alt={p.alt} fill sizes="(min-width:1280px) 380px, (min-width:1024px) 30vw, (min-width:640px) 50vw, 100vw" className={p.pos} />
                            </div>
                          </div>
                        ))}
                        {art.crops && (
                          <div className="flex gap-4">
                            {art.crops.map((c) => <Thumb key={c} name={c} width={art.crops!.length > 1 ? 124 : 156} />)}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                  <div className="space-y-14 sm:space-y-16 print:space-y-0">
                    {g.id === "pizza" && <PizzaTable />}
                    {g.sections.map((s) => <SectionBlock key={s.id} s={s} />)}
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <div className="wrap mt-10 print:mt-4 space-y-2 text-sm print:text-[7pt] leading-relaxed">
        <p className="text-coral-deep print:text-black">*{menuMeta.disclaimer}</p>
        <p className="text-smoke print:text-black">{menuMeta.cardNote}</p>
      </div>
    </>
  );
}
