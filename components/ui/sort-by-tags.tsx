"use client";

import { useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";

type TagCount = { tag: string; count: number };

const VISIBLE = 12;

export default function SortByTags({ tags }: { tags: TagCount[] }) {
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

    const chip =
        "rounded-full bg-neutral-100 cursor-pointer px-4 py-2.5 text-xs font-medium uppercase transition active:scale-95 flex items-center gap-2";

    return (
        <div className="max-w-[75rem] overflow-x-auto flex items-center gap-2 relative scroll-fade-l scroll-fade-r scrollbar-none" role="group" aria-label="Filter by tag">
            <button
                type="button"
                onClick={() => update([])}
                aria-pressed={selected.length === 0}
                className={cn(
                    chip,
                    selected.length === 0
                        ? "border-neutral-800 bg-neutral-800 text-white"
                        : "hover:bg-neutral-100"
                )}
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
                        className={cn(
                            chip,
                            active ? "border-neutral-800 bg-neutral-800 text-white" : "hover:bg-neutral-100"
                        )}
                    >
                        {tag} <div className="bg-neutral-700 w-5 h-5 flex items-center justify-center rounded-full text-white">{count}</div>
                    </button>
                );
            })}

            {tags.length > VISIBLE && (
                <button
                    type="button"
                    onClick={() => setExpanded((v) => !v)}
                    className="px-2 text-xs font-medium uppercase text-muted-foreground underline underline-offset-4"
                >
                    {expanded ? "Show less" : `Show all (${tags.length})`}
                </button>
            )}
        </div>
    );
}