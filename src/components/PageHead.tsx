/** Masthead shared by the inside pages: eyebrow, page title, arrow rule, lede. */
export default function PageHead({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className="grain">
      <div className="wrap pt-10 sm:pt-16 pb-10 sm:pb-14">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="display t-page mt-3">{title}</h1>
        <div className="rule2 left max-w-[10rem] mt-5" />
        {children}
      </div>
    </section>
  );
}
