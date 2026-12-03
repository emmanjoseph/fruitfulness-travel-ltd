"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";

type TagCount = { tag: string; count: number };

const VISIBLE = 12;

/* Louver: pills are 40px radius, hairline border, Geist Mono label,
   one vermilion accent for the active state. Fonts come from lib/fonts.ts variables. */
const mono = "font-[family-name:var(--font-mono)]";
const sans = "font-[family-name:var(--font-sans)]";

const chip =
    `${mono} shrink-0 whitespace-nowrap cursor-pointer flex items-center gap-2 rounded-[40px] border px-4 py-2.5 text-xs font-medium uppercase tracking-[0.04em] transition active:scale-95`;
const chipIdle =
    "bg-muted border-gray-200 bg-transparent text-gray-500 hover:border-gray-600 hover:text-gray-600";
const chipActive = "border-[#FF3D17] bg-[#FF3D17] text-white";

export function SortByTags({ tags }: { tags: TagCount[] }) {
    const router = useRouter();
    const pathname = usePathname();
    const params = useSearchParams();
    const [expanded, setExpanded] = useState(false);

    const selected = params.get("tags")?.split(",").filter(Boolean) ?? [];

    const update = (nextTags: string[]) => {
        const next = new URLSearchParams(params.toString());
        if (nextTags.length) next.set("tags", nextTags.join(","));
        else next.delete("tags");
        const qs = next.toString();
        router.push(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    };

    const toggle = (tag: string) =>
        update(selected.includes(tag) ? selected.filter((t) => t !== tag) : [...selected, tag]);

    // keep selected tags visible even when the list is collapsed
    const visible = expanded
        ? tags
        : tags.filter((t, i) => i < VISIBLE || selected.includes(t.tag));

    return (
        <div
            className="max-w-[75rem] overflow-x-auto flex items-center gap-2 relative scroll-fade-l scroll-fade-r scrollbar-none"
            role="group"
            aria-label="Filter by tag"
        >
            <button
                type="button"
                onClick={() => update([])}
                aria-pressed={selected.length === 0}
                className={cn(chip, selected.length === 0 ? chipActive : chipIdle)}
            >
                All
            </button>

            {visible.map(({ tag, count }) => {
                const active = selected.includes(tag);
                return (
                    <button
                        key={tag}
                        type="button"
                        onClick={() => toggle(tag)}
                        aria-pressed={active}
                        className={cn(chip, active ? chipActive : chipIdle)}
                    >
                        {tag}
                        <span
                            className={cn(
                                "flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[11px] tabular-nums",
                                active
                                    ? "bg-[#0D0D0B] text-[#EFECE4]"
                                    : "border border-gray-400 text-gray-400 bg-muted"
                            )}
                        >
                            {count}
                        </span>
                    </button>
                );
            })}

            {tags.length > VISIBLE && (
                <button
                    type="button"
                    onClick={() => setExpanded((v) => !v)}
                    className={`${mono} shrink-0 whitespace-nowrap px-2 text-xs font-medium uppercase tracking-[0.04em] text-[rgba(239,236,228,0.6)] underline underline-offset-4 hover:text-[#EFECE4]`}
                >
                    {expanded ? "Show less" : `Show all (${tags.length})`}
                </button>
            )}
        </div>
    );
}

export function PaginationControls({
                                       currentPage,
                                       totalPages,
                                   }: {
    currentPage: number;
    totalPages: number;
}) {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const navigate = (page: number) => {
        const params = new URLSearchParams(searchParams.toString());
        params.set("page", String(page));
        router.push(`${pathname}?${params.toString()}`, { scroll: false });
    };

    if (totalPages <= 1) return null;

    const btn =
        `${mono} rounded-[40px] border-[rgba(239,236,228,0.16)] bg-transparent text-xs uppercase tracking-[0.04em] text-[#EFECE4] hover:border-[#FF3D17] hover:bg-transparent hover:text-[#FF3D17] disabled:opacity-30`;

    return (
        <div className="flex items-center justify-center gap-3 py-8">
            <Button variant="outline" size="sm" className={btn} disabled={currentPage <= 1} onClick={() => navigate(currentPage - 1)}>
                <ChevronLeft className="size-4" />
                Previous
            </Button>

            <span className={`${sans} text-sm text-[rgba(239,236,228,0.6)]`}>
                Page {currentPage} of {totalPages}
            </span>

            <Button variant="outline" size="sm" className={btn} disabled={currentPage >= totalPages} onClick={() => navigate(currentPage + 1)}>
                Next
                <ChevronRight className="size-4" />
            </Button>
        </div>
    );
}