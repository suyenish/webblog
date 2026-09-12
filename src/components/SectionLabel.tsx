export default function SectionLabel({
  index,
  label,
}: {
  index: string;
  label: string;
}) {
  return (
    <div className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-muted">
      <span className="text-accent">{"// "}</span>
      {index} — {label}
    </div>
  );
}
