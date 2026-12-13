export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-ink/15 border-y border-ink/15">
      {items.map((f) => (
        <details key={f.q} className="group py-1" data-reveal>
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
            <h3 className="display text-xl leading-snug sm:text-2xl">{f.q}</h3>
            <span aria-hidden="true" className="mt-1 grid size-8 shrink-0 place-items-center rounded-full border border-ink/20 transition duration-300 group-open:rotate-45 group-open:bg-ink group-open:text-bone">
              +
            </span>
          </summary>
          <p className="max-w-3xl pb-8 text-lg leading-relaxed text-ink/75">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
