import Image from "next/image";

/**
 * The four food photos cut from a Facebook collage. They are about 360px
 * across, so they never render wider than 160px (still sharp on a 2x phone).
 * Each also has a white sliver of the collage baked into its edges: `scale`
 * and `origin` push that outside the frame. Replace with originals from
 * Mitchell and these can go back to being ordinary full-size photos.
 */
const crops = {
  pepperoni: { w: 360, h: 360, scale: 1.06, origin: "69% 93%", alt: "A pepperoni pizza being cut" },
  "steak-sub": { w: 360, h: 360, scale: 1.05, origin: "10% 100%", alt: "Steak and cheese sub with fries in a basket" },
  wings: { w: 330, h: 370, scale: 1.08, origin: "100% 62%", alt: "Sauced wings with celery and ranch" },
  pizzas: { w: 330, h: 370, scale: 1.08, origin: "0% 62%", alt: "Two pepperoni pizzas on trays" },
} as const;

export type Crop = keyof typeof crops;

export default function Thumb({ name, width = 128 }: { name: Crop; width?: number }) {
  const c = crops[name];
  const w = Math.min(width, 160);
  return (
    <div className="mount shrink-0 self-start">
      <div className="frame" style={{ width: w, aspectRatio: `${c.w} / ${c.h}` }}>
        <Image
          src={`/img/${name}.jpg`}
          alt={c.alt}
          width={w}
          height={Math.round((w * c.h) / c.w)}
          className="h-full w-full"
          style={{ transform: `scale(${c.scale})`, transformOrigin: c.origin }}
        />
      </div>
    </div>
  );
}
