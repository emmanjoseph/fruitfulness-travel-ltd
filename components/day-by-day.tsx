import { Plus } from "lucide-react";

export type Day = { day: number; title: string; location?: string; description: string };

export default function DayByDay({ days }: { days: Day[] }) {
    return (
        <div className="divide-y divide-border border-y border-border">
            {days.map((d, i) => (
                <details key={d.day} className="group py-5" open={i === 0}>
                    <summary className="flex cursor-pointer list-none items-start gap-6 [&::-webkit-details-marker]:hidden">
            <span className="w-8 pt-1 font-mono text-xs tabular-nums text-muted-foreground">
              {String(d.day).padStart(2, "0")}
            </span>
                        <span className="flex-1">
              <span className="block text-lg font-semibold text-neutral-900">
                Day {d.day} · {d.title}
              </span>
                            {d.location && (
                                <span className="block text-xs uppercase text-muted-foreground">{d.location}</span>
                            )}
            </span>
                        <Plus className="mt-1 size-5 shrink-0 transition-transform duration-300 group-open:rotate-45" />
                    </summary>
                    <p className="mt-3 max-w-2xl pl-14 text-sm text-neutral-600">{d.description}</p>
                </details>
            ))}
        </div>
    );
}