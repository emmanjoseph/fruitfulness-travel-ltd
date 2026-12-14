import type { ReactNode } from "react";

export type Fact = { label: string; value?: string | null; node?: ReactNode; strong?: boolean };

export function Effort({ level }: { level: number }) {
    return (
        <span className="flex items-center gap-2">
      <span className="flex gap-1" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, i) => (
            <span key={i} className={`h-2 w-2 rounded-full ${i < level ? "bg-neutral-900" : "bg-neutral-300"}`} />
        ))}
      </span>
      <span>{level} / 5</span>
    </span>
    );
}

export default function TourFacts({ items }: { items: Fact[] }) {
    const facts = items.filter((f) => f.value || f.node);
    return (
        <section className={'bg-[#0d0d0b] text-neutral-300'}>
            <section className="container mx-auto">
                <dl className="grid grid-cols-2 gap-x-6 gap-y-8 border-b border-border/80 py-10 md:grid-cols-3 lg:grid-cols-[repeat(auto-fit,minmax(150px,1fr))]">
                    {facts.map((f) => (
                        <div key={f.label} className="space-y-1">
                            <dt className="text-xs uppercase text-muted-foreground">{f.label}</dt>
                            <dd className={f.strong ? "text-3xl font-bold tracking-tighter" : "text-base font-semibold"}>
                                {f.node ?? f.value}
                            </dd>
                        </div>
                    ))}
                </dl>
            </section>
        </section>

    );
}