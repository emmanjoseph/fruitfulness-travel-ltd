"use client"

import { useMemo, useState } from "react"
import { cn } from "@/lib/utils"
import { trips, type Trip } from "@/lib/mock-trips"
import { display, serif, sans, mono } from "@/lib/fonts"

const stages = ["inquiry", "pending", "confirmed"] as const
const filters = ["all", ...stages] as const

const statusStyle: Record<Trip["status"], { pill: string; dot: string }> = {
    confirmed: { pill: "bg-[#efece4] text-[#0d0d0b]", dot: "bg-[#efece4]" },
    pending: { pill: "bg-[#ff3d17] text-[#0d0d0b]", dot: "bg-[#ff3d17]" },
    inquiry: { pill: "border border-[#efece4]/40 text-[#efece4]", dot: "bg-[#efece4]/40" },
}

const utc = (s: string) => new Date(`${s}T00:00:00Z`)
const fmt = (s: string) => utc(s).toLocaleDateString("en-KE", { day: "numeric", month: "short", timeZone: "UTC" })
const nights = (t: Trip) => Math.round((utc(t.end).getTime() - utc(t.start).getTime()) / 86_400_000)
const initials = (n: string) => n.split(" ").map((x) => x[0]).join("").slice(0, 2).toUpperCase()

const label =
    "font-[family-name:var(--font-mono)] text-xs font-medium uppercase leading-[1.4] tracking-[0.04em]"
const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff3d17]"
const surface = "rounded-[4px] bg-[#22211e] p-5"

function Avatar({ trip, className, inverted }: { trip: Trip; className?: string; inverted?: boolean }) {
    return (
        <span
            aria-hidden
            className={cn(
                "flex size-10 shrink-0 items-center justify-center rounded-full font-[family-name:var(--font-display)] text-lg font-black uppercase leading-none tracking-[0.02em]",
                inverted ? "bg-[#0d0d0b] text-[#efece4]" : "bg-[#efece4] text-[#0d0d0b]",
                className
            )}
        >
            {initials(trip.client)}
        </span>
    )
}

function Stepper({ status }: { status: Trip["status"] }) {
    const current = stages.indexOf(status)
    return (
        <ol className="grid grid-cols-3 gap-2" aria-label="Booking stage">
            {stages.map((s, i) => {
                const done = i <= current
                return (
                    <li key={s} className="flex flex-col gap-2" aria-current={i === current ? "step" : undefined}>
                        <span className={cn("block h-0.5", done ? "bg-[#ff3d17]" : "bg-[#efece4]/15")} />
                        <span className={cn(label, done ? "text-[#efece4]" : "text-[#efece4]/40")}>
                            ({String(i + 1).padStart(2, "0")}) {s}
                        </span>
                    </li>
                )
            })}
        </ol>
    )
}

export default function TripsPanel() {
    const [filter, setFilter] = useState<(typeof filters)[number]>("all")
    const [query, setQuery] = useState("")
    const [activeId, setActiveId] = useState<string | null>(trips[0]?.id ?? null)

    const counts = useMemo(
        () => ({
            all: trips.length,
            inquiry: trips.filter((t) => t.status === "inquiry").length,
            pending: trips.filter((t) => t.status === "pending").length,
            confirmed: trips.filter((t) => t.status === "confirmed").length,
        }),
        []
    )

    const list = useMemo(() => {
        const q = query.trim().toLowerCase()
        return trips.filter(
            (t) =>
                (filter === "all" || t.status === filter) &&
                `${t.client} ${t.destination}`.toLowerCase().includes(q)
        )
    }, [filter, query])

    // Detail follows the list: if the selection got filtered out, fall back to the first match
    const active = list.find((t) => t.id === activeId) ?? list[0] ?? null

    const whatsappHref = (t: Trip) =>
        `https://wa.me/?text=${encodeURIComponent(
            `Hi ${t.client.split(" ")[0]}, a quick update on your ${t.destination} safari (${fmt(t.start)} – ${fmt(t.end)}).`
        )}`

    const outlineBtn = cn(
        "inline-flex h-11 items-center rounded-full border border-[#efece4]/30 px-5 font-[family-name:var(--font-sans)] text-sm font-medium tracking-[-0.01em] text-[#efece4] transition hover:border-[#efece4] active:scale-95 motion-reduce:active:scale-100",
        focus
    )

    return (
        <div
            className={`${display.variable} ${serif.variable} ${sans.variable} ${mono.variable} @container text-[#efece4]`}
        >
            <div className="grid gap-4 @2xl:grid-cols-2">
                {/* List */}
                <section className={cn(surface, "flex flex-col gap-4")} aria-label="Bookings">
                    <div className="flex items-end justify-between gap-3">
                        <h2 className="font-[family-name:var(--font-display)] text-[44px] font-black uppercase leading-[0.9] tracking-[-0.01em]">
                            Bookings
                        </h2>
                        <span className={cn(label, "tabular-nums text-[#efece4]/60")}>{list.length} shown</span>
                    </div>

                    <div className="relative">
                        <input
                            type="search"
                            aria-label="Search bookings"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Search client or destination"
                            className="h-11 w-full rounded-full border border-[#efece4]/15 bg-[#0d0d0b] px-5 pr-20 font-[family-name:var(--font-sans)] text-sm text-[#efece4] outline-none transition placeholder:text-[#efece4]/40 focus:border-[#ff3d17] [&::-webkit-search-cancel-button]:hidden"
                        />
                        {query && (
                            <button
                                onClick={() => setQuery("")}
                                aria-label="Clear search"
                                className={cn(
                                    label,
                                    "absolute right-4 top-1/2 -translate-y-1/2 text-[#efece4]/60 transition-colors hover:text-[#efece4]",
                                    focus
                                )}
                            >
                                Clear
                            </button>
                        )}
                    </div>

                    <div
                        role="group"
                        aria-label="Filter by status"
                        className="grid grid-cols-4 gap-1 rounded-full bg-[#0d0d0b] p-1"
                    >
                        {filters.map((f) => (
                            <button
                                key={f}
                                onClick={() => setFilter(f)}
                                aria-pressed={filter === f}
                                className={cn(
                                    label,
                                    "flex items-center justify-center gap-1.5 rounded-full px-1 py-2 text-[11px] transition motion-reduce:transition-none",
                                    focus,
                                    filter === f
                                        ? "bg-[#efece4] text-[#0d0d0b]"
                                        : "text-[#efece4]/60 hover:text-[#efece4]"
                                )}
                            >
                                {f}
                                <span className="tabular-nums opacity-60">{counts[f]}</span>
                            </button>
                        ))}
                    </div>

                    <ul className="-mx-1 max-h-[32rem] overflow-y-auto px-1">
                        {list.length === 0 && (
                            <li className="flex flex-col items-center gap-2 py-10 text-center">
                                <p className="font-[family-name:var(--font-serif)] text-[26px] italic leading-[1.1] text-[#efece4]/80">
                                    No trips match.
                                </p>
                                <p className={cn(label, "text-[#efece4]/50")}>Try another filter or search</p>
                            </li>
                        )}
                        {list.map((t) => {
                            const on = t.id === active?.id
                            return (
                                <li key={t.id} className={cn(!on && "border-t border-[#efece4]/15")}>
                                    <button
                                        onClick={() => setActiveId(t.id)}
                                        aria-current={on}
                                        className={cn(
                                            "flex w-full items-center gap-3 rounded-[4px] p-3 text-left transition active:scale-[0.99] motion-reduce:transition-none motion-reduce:active:scale-100",
                                            focus,
                                            on
                                                ? "bg-[#efece4] text-[#0d0d0b]"
                                                : "hover:bg-[#efece4]/5"
                                        )}
                                    >
                                        <Avatar trip={t} inverted={on} />
                                        <div className="min-w-0 flex-1">
                                            <p className="truncate font-[family-name:var(--font-serif)] text-[22px] leading-[1.1] tracking-[-0.01em]">
                                                {t.client}
                                            </p>
                                            <p
                                                className={cn(
                                                    label,
                                                    "truncate",
                                                    on ? "text-[#0d0d0b]/70" : "text-[#efece4]/60"
                                                )}
                                            >
                                                {t.destination}
                                            </p>
                                        </div>
                                        <div className="flex shrink-0 flex-col items-end gap-1">
                                            <span className={cn(label, "tabular-nums")}>{fmt(t.start)}</span>
                                            <span
                                                className={cn(
                                                    label,
                                                    "flex items-center gap-1.5 text-[11px]",
                                                    on ? "text-[#0d0d0b]/70" : "text-[#efece4]/60"
                                                )}
                                            >
                                                <span
                                                    className={cn(
                                                        "size-1.5 rounded-full",
                                                        on && t.status === "confirmed"
                                                            ? "bg-[#0d0d0b]"
                                                            : statusStyle[t.status].dot
                                                    )}
                                                />
                                                {t.status}
                                            </span>
                                        </div>
                                    </button>
                                </li>
                            )
                        })}
                    </ul>
                </section>

                {/* Detail */}
                <section className={surface} aria-label="Booking details" aria-live="polite">
                    {!active ? (
                        <div className="flex h-full min-h-64 flex-col items-center justify-center gap-2 text-center">
                            <p className="font-[family-name:var(--font-serif)] text-[26px] italic leading-[1.1] text-[#efece4]/80">
                                Nothing selected
                            </p>
                            <p className={cn(label, "text-[#efece4]/50")}>Select a booking to see details</p>
                        </div>
                    ) : (
                        <div className="flex flex-col gap-6">
                            <header className="flex items-start justify-between gap-3">
                                <div className="flex min-w-0 items-center gap-3">
                                    <Avatar trip={active} className="size-14 text-2xl" />
                                    <div className="min-w-0">
                                        <h3 className="truncate font-[family-name:var(--font-serif)] text-[30px] leading-[1.05] tracking-[-0.01em]">
                                            {active.client}
                                        </h3>
                                        <p className={cn(label, "truncate text-[#efece4]/60")}>
                                            {active.destination} · #{active.id}
                                        </p>
                                    </div>
                                </div>
                                <span className={cn(label, "shrink-0 rounded-full px-3 py-1.5", statusStyle[active.status].pill)}>
                                    {active.status}
                                </span>
                            </header>

                            <div className="grid grid-cols-3 divide-x divide-[#efece4]/15 border-y border-[#efece4]/15">
                                {[
                                    { label: "Nights", value: nights(active) },
                                    { label: "Guests", value: active.guests },
                                    { label: "Dates", value: `${fmt(active.start)} – ${fmt(active.end)}`, small: true },
                                ].map(({ label: l, value, small }) => (
                                    <div key={l} className="flex flex-col justify-between gap-4 px-3 py-4 first:pl-0">
                                        <p className={cn(label, "text-[#efece4]/60")}>{l}</p>
                                        <p
                                            className={cn(
                                                "truncate tabular-nums",
                                                small
                                                    ? "font-[family-name:var(--font-serif)] text-[22px] leading-[1.1]"
                                                    : "font-[family-name:var(--font-display)] text-[56px] font-black leading-[0.85]"
                                            )}
                                        >
                                            {value}
                                        </p>
                                    </div>
                                ))}
                            </div>

                            <Stepper status={active.status} />

                            <dl className="border-b border-[#efece4]/15">
                                {[
                                    ["Pickup", active.pickup],
                                    ["Guide", active.guide],
                                    ["Vehicle", active.vehicle],
                                    ["Notes", active.notes],
                                ].map(([dt, dd]) => (
                                    <div
                                        key={dt}
                                        className="grid grid-cols-[88px_1fr] gap-3 border-t border-[#efece4]/15 py-3.5"
                                    >
                                        <dt className={cn(label, "pt-0.5 text-[#efece4]/60")}>{dt}</dt>
                                        <dd className="min-w-0 break-words font-[family-name:var(--font-sans)] text-[15px] leading-[1.45] text-[#efece4]/90">
                                            {dd || <span className="text-[#efece4]/40">—</span>}
                                        </dd>
                                    </div>
                                ))}
                            </dl>

                            <div className="flex flex-wrap gap-2">
                                {active.status !== "confirmed" && (
                                    <button
                                        // TODO: wire to your confirm action
                                        className={cn(
                                            "inline-flex h-11 items-center rounded-full bg-[#efece4] px-5 font-[family-name:var(--font-sans)] text-sm font-medium tracking-[-0.01em] text-[#0d0d0b] transition hover:bg-white active:scale-95 motion-reduce:active:scale-100",
                                            focus
                                        )}
                                    >
                                        Confirm trip
                                    </button>
                                )}
                                <button
                                    // TODO: wire to itinerary send
                                    className={outlineBtn}
                                >
                                    Send itinerary
                                </button>
                                <a
                                    href={whatsappHref(active)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={outlineBtn}
                                >
                                    WhatsApp ↗
                                </a>
                            </div>
                        </div>
                    )}
                </section>
            </div>
        </div>
    )
}