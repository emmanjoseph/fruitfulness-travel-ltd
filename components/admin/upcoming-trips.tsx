// components/admin/upcoming-trips.tsx
"use client"

import { useEffect, useMemo, useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { trips } from "@/lib/mock-trips"
import { display, serif, sans, mono } from "@/lib/fonts"

const key = (d: Date) =>
    `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`
const parse = (s: string) => {
    const [y, m, d] = s.split("-").map(Number)
    return new Date(y, m - 1, d)
}
const mondayOf = (d: Date) => {
    const x = new Date(d.getFullYear(), d.getMonth(), d.getDate())
    x.setDate(x.getDate() - ((x.getDay() + 6) % 7))
    return x
}
const diffDays = (a: string, b: string) =>
    Math.round((parse(a).getTime() - parse(b).getTime()) / 86_400_000)
const fmt = (s: string, o: Intl.DateTimeFormatOptions) => parse(s).toLocaleDateString("en-KE", o)

type Trip = (typeof trips)[number]

function tripStatus(t: Trip, todayKey: string) {
    const total = diffDays(t.end, t.start) + 1
    if (t.start <= todayKey && todayKey <= t.end) {
        return { label: `Day ${diffDays(todayKey, t.start) + 1} of ${total}`, tone: "live" as const }
    }
    if (t.end < todayKey) return { label: "Completed", tone: "done" as const }
    const d = diffDays(t.start, todayKey)
    return { label: d === 1 ? "Tomorrow" : `In ${d} days`, tone: "soon" as const }
}

const label =
    "font-[family-name:var(--font-mono)] text-xs font-medium uppercase leading-[1.4] tracking-[0.04em]"

const focusRing =
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff3d17]"

// date | rail | content
const row = "grid grid-cols-[48px_16px_1fr] gap-x-3"

export default function UpcomingTrips() {
    const [today, setToday] = useState<Date | null>(null)
    const [weekStart, setWeekStart] = useState<Date | null>(null)
    const [selected, setSelected] = useState<string | null>(null)

    useEffect(() => {
        const now = new Date()
        setToday(now)
        setWeekStart(mondayOf(now))
    }, [])

    const confirmed = useMemo(
        () => trips.filter((t) => t.status === "confirmed").sort((a, b) => a.start.localeCompare(b.start)),
        []
    )

    if (!today || !weekStart) {
        return <div className="h-full min-h-96 animate-pulse rounded-[4px] bg-[#22211e]" />
    }

    const todayKey = key(today)
    const days = Array.from({ length: 7 }, (_, i) => {
        const d = new Date(weekStart)
        d.setDate(d.getDate() + i)
        return d
    })
    const weekEnd = days[6]
    const isCurrentWeek = key(weekStart) === key(mondayOf(today))

    const tripsOn = (k: string) => confirmed.filter((t) => t.start <= k && k <= t.end).length
    const shift = (n: number) => {
        const d = new Date(weekStart)
        d.setDate(d.getDate() + n * 7)
        setWeekStart(d)
    }

    const title =
        weekStart.getMonth() === weekEnd.getMonth()
            ? weekStart.toLocaleString("en-KE", { month: "long", year: "numeric" })
            : `${weekStart.toLocaleString("en-KE", { month: "short" })} – ${weekEnd.toLocaleString("en-KE", {
                month: "short",
                year: "numeric",
            })}`

    const list = selected
        ? confirmed.filter((t) => t.start <= selected && selected <= t.end)
        : confirmed.filter((t) => t.end >= todayKey)

    const iconBtn = cn(
        "flex size-9 items-center justify-center rounded-full border border-[#efece4]/25 text-[#efece4] transition",
        "hover:border-[#efece4] active:scale-90 motion-reduce:transition-none motion-reduce:active:scale-100",
        focusRing
    )

    return (
        <aside
            className={`${display.variable} ${serif.variable} ${sans.variable} ${mono.variable} flex h-full flex-col gap-6 rounded-[4px] bg-[#22211e] p-5 text-[#efece4]`}
        >
            {/* Header */}
            <header className="flex items-end justify-between gap-3">
                <div className="flex flex-col gap-1.5">
                    <p className={cn(label, "text-[#efece4]/60")}>Schedule</p>
                    <h2 className="font-[family-name:var(--font-serif)] text-[30px] italic leading-[1.05] tracking-[-0.01em]">
                        {title}
                    </h2>
                </div>

                <div className="flex items-center gap-1.5">
                    {!isCurrentWeek && (
                        <button
                            onClick={() => {
                                setWeekStart(mondayOf(today))
                                setSelected(null)
                            }}
                            className={cn(
                                label,
                                "rounded-full bg-[#efece4] px-3.5 py-2.5 text-[#0d0d0b] transition hover:bg-white active:scale-95",
                                focusRing
                            )}
                        >
                            Today
                        </button>
                    )}
                    <button onClick={() => shift(-1)} aria-label="Previous week" className={iconBtn}>
                        <ChevronLeft className="size-4" />
                    </button>
                    <button onClick={() => shift(1)} aria-label="Next week" className={iconBtn}>
                        <ChevronRight className="size-4" />
                    </button>
                </div>
            </header>

            {/* Week strip */}
            <div role="group" aria-label="Select a day" className="grid grid-cols-7 gap-1">
                {days.map((d) => {
                    const k = key(d)
                    const active = selected === k
                    const isToday = k === todayKey
                    const count = tripsOn(k)
                    return (
                        <button
                            key={k}
                            onClick={() => setSelected(active ? null : k)}
                            aria-pressed={active}
                            aria-label={`${d.toLocaleDateString("en-KE", { weekday: "long", day: "numeric", month: "long" })}${
                                count ? `, ${count} trip${count > 1 ? "s" : ""}` : ""
                            }`}
                            className={cn(
                                "group flex min-h-[68px] flex-col items-center justify-center gap-1 rounded-[4px] py-2 transition active:scale-95",
                                "motion-reduce:transition-none motion-reduce:active:scale-100",
                                focusRing,
                                active ? "bg-[#efece4] text-[#0d0d0b]" : "hover:bg-[#efece4]/10"
                            )}
                        >
                            <span
                                className={cn(
                                    label,
                                    "text-[11px]",
                                    active ? "text-[#0d0d0b]/60" : "text-[#efece4]/50"
                                )}
                            >
                                {d.toLocaleString("en-KE", { weekday: "short" }).slice(0, 2)}
                            </span>
                            <span
                                className={cn(
                                    "font-[family-name:var(--font-display)] text-[26px] font-black leading-none tabular-nums",
                                    !active && isToday && "text-[#ff3d17]"
                                )}
                            >
                                {d.getDate()}
                            </span>
                            <span
                                className={cn(
                                    "size-1.5 rounded-full transition",
                                    count ? "bg-[#ff3d17]" : "bg-transparent"
                                )}
                            />
                        </button>
                    )
                })}
            </div>

            {/* List heading */}
            <div className="flex items-baseline justify-between gap-3">
                <h3 className={cn(label, "text-[#efece4]/60")}>
                    {selected ? fmt(selected, { weekday: "long", day: "numeric", month: "short" }) : "Upcoming"}
                    <span className="ml-2 tabular-nums text-[#ff3d17]">
                        {String(list.length).padStart(2, "0")}
                    </span>
                </h3>
                {selected && (
                    <button
                        onClick={() => setSelected(null)}
                        className={cn(
                            label,
                            "border-b border-[#efece4]/50 pb-0.5 text-[#efece4] transition-colors hover:border-[#efece4]",
                            focusRing
                        )}
                    >
                        Show all
                    </button>
                )}
            </div>

            {/* Timeline */}
            <ol className="-mx-1 flex-1 overflow-y-auto px-1 pb-1">
                {list.length === 0 && (
                    <li className="flex h-full min-h-40 flex-col items-center justify-center gap-2 text-center">
                        <p className="font-[family-name:var(--font-serif)] text-[26px] italic leading-[1.1] text-[#efece4]/80">
                            No confirmed trips
                        </p>
                        <p className={cn(label, "text-[#efece4]/50")}>
                            {selected ? "Nothing scheduled for this day" : "New bookings will show up here"}
                        </p>
                    </li>
                )}

                {/* "Today" anchor at the top of the rail */}
                {!selected && list.length > 0 && (
                    <li aria-hidden className={row}>
                        <span className={cn(label, "pt-0.5 text-right text-[#efece4]/50")}>Today</span>
                        <span className="relative flex justify-center">
                            <span className="absolute bottom-0 top-[9px] w-px bg-[#efece4]/20" />
                            <span className="relative z-10 mt-[5px] size-2 rounded-full bg-[#efece4]" />
                        </span>
                        <span className="h-6" />
                    </li>
                )}

                {list.map((t, i) => {
                    const status = tripStatus(t, todayKey)
                    const featured = !selected && i === 0
                    const nights = diffDays(t.end, t.start)
                    const nextTrip = list[i + 1]
                    const gap = nextTrip ? diffDays(nextTrip.start, t.end) : 0
                    const connectUp = i > 0 || !selected

                    const node =
                        status.tone === "live"
                            ? "bg-[#ff3d17]"
                            : status.tone === "done"
                                ? "bg-[#efece4]/30"
                                : cn(
                                    "border-2 bg-[#22211e]",
                                    featured ? "border-[#ff3d17]" : "border-[#efece4]/40"
                                )

                    return (
                        <li key={t.id} className={row}>
                            {/* Date */}
                            <div className="flex flex-col items-end">
                                <span
                                    className={cn(
                                        "font-[family-name:var(--font-display)] text-[34px] font-black leading-[0.9] tabular-nums",
                                        featured && "text-[#ff3d17]"
                                    )}
                                >
                                    {fmt(t.start, { day: "numeric" })}
                                </span>
                                <span className={cn(label, "text-[#efece4]/50")}>
                                    {fmt(t.start, { month: "short" })}
                                </span>
                            </div>

                            {/* Rail */}
                            <span className="relative flex justify-center">
                                {i < list.length - 1 && (
                                    <span
                                        className={cn(
                                            "absolute bottom-0 w-px bg-[#efece4]/20",
                                            connectUp ? "top-0" : "top-[16px]"
                                        )}
                                    />
                                )}
                                {i === list.length - 1 && connectUp && (
                                    <span className="absolute top-0 h-[16px] w-px bg-[#efece4]/20" />
                                )}
                                <span className={cn("relative z-10 mt-[10px] size-3 rounded-full", node)}>
                                    {status.tone === "live" && (
                                        <span className="absolute inset-0 animate-ping rounded-full bg-[#ff3d17] opacity-60 motion-reduce:hidden" />
                                    )}
                                </span>
                            </span>

                            {/* Content */}
                            <div className={cn("flex min-w-0 flex-col gap-2", i < list.length - 1 ? "pb-7" : "pb-2")}>
                                <div className="flex items-center justify-between gap-2">
                                    <span
                                        className={cn(
                                            label,
                                            status.tone === "live" && "text-[#ff3d17]",
                                            status.tone === "soon" &&
                                            (featured ? "text-[#ff3d17]" : "text-[#efece4]/80"),
                                            status.tone === "done" && "text-[#efece4]/40"
                                        )}
                                    >
                                        {status.label}
                                    </span>
                                    <span className={cn(label, "shrink-0 tabular-nums text-[#efece4]/50")}>
                                        → {fmt(t.end, { day: "numeric", month: "short" })}
                                    </span>
                                </div>

                                <p className="font-[family-name:var(--font-serif)] text-[28px] leading-[1.05] tracking-[-0.01em]">
                                    {t.client}
                                </p>

                                <div className={cn(label, "flex flex-col gap-1 text-[#efece4]/60")}>
                                    <p className="truncate">
                                        {t.destination} · {nights} night{nights === 1 ? "" : "s"}
                                    </p>
                                    <p className="truncate">
                                        {t.guests} guest{t.guests === 1 ? "" : "s"} · Pickup: {t.pickup}
                                    </p>
                                </div>

                                {gap > 0 && (
                                    <p className={cn(label, "pt-3 text-[11px] text-[#efece4]/35")}>
                                        {gap} day{gap === 1 ? "" : "s"} later
                                    </p>
                                )}
                            </div>
                        </li>
                    )
                })}
            </ol>
        </aside>
    )
}