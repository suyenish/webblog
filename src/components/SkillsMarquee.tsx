export default function SkillsMarquee({
  skills,
}: {
  skills: { category: string; items: string[] }[];
}) {
  const allItems = skills.flatMap((g) => g.items);
  const loop = [...allItems, ...allItems];

  return (
    <div className="overflow-hidden border-y border-border py-6">
      <div className="marquee-track flex w-max gap-3">
        {loop.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="whitespace-nowrap rounded-full border border-border-strong bg-background-alt px-4 py-2 font-mono text-sm text-muted"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
