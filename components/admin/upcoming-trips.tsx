// components/admin/upcoming-trips.tsx
"use client"

import { useEffect, useMemo, useState } from "react"
import { CalendarX2, ChevronLeft, ChevronRight, MapPin, Users } from "lucide-react"
import { cn } from "@/lib/utils"
import { trips } from "@/lib/mock-trips"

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
        return <div className="h-full min-h-96 animate-pulse rounded-[32px] bg-neutral-100" />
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

    const iconBtn =
        "flex size-9 items-center justify-center rounded-full text-neutral-700 transition active:scale-90 hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 motion-reduce:transition-none motion-reduce:active:scale-100"

    return (
        <aside className="flex h-full flex-col gap-5 rounded-[32px] bg-linear-to-b from-white to-neutral-50 p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-12px_rgba(0,0,0,0.12)] ring-1 ring-black/5">
            {/* Header */}
            <header className="flex items-center justify-between gap-2">
                <div>
                    <p className="text-[11px] font-medium uppercase tracking-wider text-neutral-400">Schedule</p>
                    <h2 className="text-xl font-semibold tracking-tight text-neutral-900">{title}</h2>
                </div>
                <div className="flex items-center gap-1 rounded-full bg-neutral-100/80 p-1 backdrop-blur">
                    {!isCurrentWeek && (
                        <button
                            onClick={() => {
                                setWeekStart(mondayOf(today))
                                setSelected(null)
                            }}
                            className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-violet-600 shadow-sm transition active:scale-95 focus-visible:outline-2 focus-visible:outline-violet-500"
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
            <div role="group" aria-label="Select a day" className="grid grid-cols-7 gap-1.5">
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
                                "group flex min-h-[60px] flex-col items-center justify-center gap-1 rounded-2xl py-2 transition active:scale-95",
                                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500",
                                "motion-reduce:transition-none motion-reduce:active:scale-100",
                                active ? "bg-neutral-900 shadow-md" : "hover:bg-neutral-100"
                            )}
                        >
                            <span
                                className={cn(
                                    "text-[11px] font-medium uppercase tracking-wide",
                                    active ? "text-white/60" : "text-neutral-400"
                                )}
                            >
                                {d.toLocaleString("en-KE", { weekday: "short" }).slice(0, 2)}
                            </span>
                            <span
                                className={cn(
                                    "text-base font-semibold tabular-nums",
                                    active ? "text-white" : isToday ? "text-violet-600" : "text-neutral-900"
                                )}
                            >
                                {d.getDate()}
                            </span>
                            <span
                                className={cn(
                                    "h-1 w-1 rounded-full transition",
                                    count ? (active ? "bg-emerald-400" : "bg-emerald-500") : "bg-transparent"
                                )}
                            />
                        </button>
                    )
                })}
            </div>

            {/* List heading */}
            <div className="flex items-baseline justify-between">
                <h3 className="text-sm font-semibold text-neutral-900">
                    {selected ? fmt(selected, { weekday: "long", day: "numeric", month: "short" }) : "Upcoming"}
                    <span className="ml-2 font-normal tabular-nums text-neutral-400">{list.length}</span>
                </h3>
                {selected && (
                    <button
                        onClick={() => setSelected(null)}
                        className="rounded-md text-xs font-medium text-violet-600 hover:underline focus-visible:outline-2 focus-visible:outline-violet-500"
                    >
                        Show all
                    </button>
                )}
            </div>

            {/* Trips */}
            <ol className="-mx-1 flex-1 space-y-2.5 overflow-y-auto px-1 pb-1">
                {list.length === 0 && (
                    <li className="flex h-full min-h-40 flex-col items-center justify-center gap-2 text-center">
                        <CalendarX2 className="size-8 text-neutral-300" strokeWidth={1.5} />
                        <p className="text-sm font-medium text-neutral-700">No confirmed trips</p>
                        <p className="text-xs text-neutral-400">
                            {selected ? "Nothing scheduled for this day." : "New bookings will show up here."}
                        </p>
                    </li>
                )}

                {list.map((t, i) => {
                    const status = tripStatus(t, todayKey)
                    const featured = !selected && i === 0
                    const nights = diffDays(t.end, t.start)
                    return (
                        <li
                            key={t.id}
                            className={cn(
                                "rounded-3xl p-4 ring-1 transition hover:-translate-y-px hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0",
                                featured
                                    ? "bg-neutral-900 text-white ring-white/10 shadow-lg"
                                    : "bg-white text-neutral-900 ring-black/5 shadow-sm"
                            )}
                        >
                            <div className="flex items-center justify-between gap-2">
                                <span
                                    className={cn(
                                        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold",
                                        status.tone === "live" && "bg-emerald-500/15 text-emerald-600",
                                        status.tone === "soon" &&
                                        (featured ? "bg-white/10 text-white/80" : "bg-violet-100 text-violet-700"),
                                        status.tone === "done" && "bg-neutral-100 text-neutral-500",
                                        featured && status.tone === "live" && "bg-emerald-400/20 text-emerald-300"
                                    )}
                                >
                                    {status.tone === "live" && (
                                        <span className="relative flex size-1.5">
                                            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:hidden" />
                                            <span className="relative inline-flex size-1.5 rounded-full bg-emerald-500" />
                                        </span>
                                    )}
                                    {status.label}
                                </span>
                                <span
                                    className={cn(
                                        "text-xs tabular-nums",
                                        featured ? "text-white/60" : "text-neutral-400"
                                    )}
                                >
                                    {fmt(t.start, { day: "numeric", month: "short" })} –{" "}
                                    {fmt(t.end, { day: "numeric", month: "short" })}
                                </span>
                            </div>

                            <p className="mt-3 text-base font-semibold tracking-tight">{t.client}</p>

                            <div
                                className={cn(
                                    "mt-2 space-y-1 text-xs",
                                    featured ? "text-white/70" : "text-neutral-500"
                                )}
                            >
                                <p className="flex items-center gap-1.5">
                                    <MapPin className="size-3.5 shrink-0" />
                                    <span className="truncate">{t.destination}</span>
                                    <span aria-hidden>·</span>
                                    <span className="shrink-0">
                                        {nights} night{nights === 1 ? "" : "s"}
                                    </span>
                                </p>
                                <p className="flex items-center gap-1.5">
                                    <Users className="size-3.5 shrink-0" />
                                    <span>
                                        {t.guests} guest{t.guests === 1 ? "" : "s"}
                                    </span>
                                    <span aria-hidden>·</span>
                                    <span className="truncate">Pickup: {t.pickup}</span>
                                </p>
                            </div>
                        </li>
                    )
                })}
            </ol>
        </aside>
    )
}