export default function SectionTitle({
  eyebrow,
  title,
  className = "",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <h2 className="display t-section">{title}</h2>
      <div className="rule2 left mt-4 max-w-[8rem] text-leaf" />
    </div>
  );
}
