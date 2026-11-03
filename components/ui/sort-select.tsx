"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { SORT_OPTIONS } from "@/lib/sort";
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

export function SortSelect() {
    const router = useRouter();
    const pathname = usePathname();
    const params = useSearchParams();

    const onValueChange = (value: string) => {
        const next = new URLSearchParams(params.toString());
        next.set("sort", value);
        router.push(`${pathname}?${next.toString()}`, { scroll: false });
    };

    return (
        <Select value={params.get("sort") ?? "newest"} onValueChange={onValueChange}>
            <SelectTrigger aria-label="Sort tours" className="w-[190px] h-12">
                <SelectValue placeholder="Sort" />
            </SelectTrigger>
            <SelectContent>
                <SelectGroup>
                    {SORT_OPTIONS.map((o) => (
                        <SelectItem key={o.value} value={o.value}>
                            {o.label}
                        </SelectItem>
                    ))}
                </SelectGroup>
            </SelectContent>
        </Select>
    );
}

const SortByTags = () => {
  return (
      <div>Sort by tags</div>
  )
}