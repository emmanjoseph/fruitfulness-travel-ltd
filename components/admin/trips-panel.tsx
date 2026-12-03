"use client"

import { useMemo, useState } from "react"
import { Check, MessageCircle, Search, Send, Users, Moon, MapPin, X, Inbox } from "lucide-react"
import { cn } from "@/lib/utils"
import { trips, type Trip } from "@/lib/mock-trips"

const stages = ["inquiry", "pending", "confirmed"] as const
const filters = ["all", ...stages] as const

const statusStyle: Record<Trip["status"], { pill: string; dot: string }> = {
    confirmed: { pill: "bg-emerald-100 text-emerald-700", dot: "bg-emerald-500" },
    pending: { pill: "bg-amber-100 text-amber-700", dot: "bg-amber-500" },
    inquiry: { pill: "bg-violet-100 text-violet-700", dot: "bg-violet-500" },
}

const utc = (s: string) => new Date(`${s}T00:00:00Z`)
const fmt = (s: string) => utc(s).toLocaleDateString("en-KE", { day: "numeric", month: "short", timeZone: "UTC" })
const nights = (t: Trip) => Math.round((utc(t.end).getTime() - utc(t.start).getTime()) / 86_400_000)
const initials = (n: string) => n.split(" ").map((x) => x[0]).join("").slice(0, 2).toUpperCase()

const tints = [
    "bg-violet-100 text-violet-700",
    "bg-emerald-100 text-emerald-700",
    "bg-amber-100 text-amber-700",
    "bg-sky-100 text-sky-700",
    "bg-rose-100 text-rose-700",
]
const tintFor = (id: string) => tints[id.charCodeAt(id.length - 1) % tints.length]

const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500"
const surface = "rounded-[32px] bg-card p-5 ring-1 ring-black/5 shadow-[0_1px_2px_rgba(0,0,0,0.04)]"

function Avatar({ trip, className }: { trip: Trip; className?: string }) {
    return (
        <span
            aria-hidden
            className={cn(
                "flex size-10 shrink-0 items-center justify-center rounded-full text-xs font-semibold",
                tintFor(trip.id),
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
                    <li key={s} className="space-y-1.5" aria-current={i === current ? "step" : undefined}>
                        <span className={cn("block h-1 rounded-full", done ? "bg-violet-500" : "bg-neutral-200")} />
                        <span className={cn("block text-[11px] font-medium capitalize", done ? "text-foreground" : "text-muted-foreground")}>
                            {s}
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

    return (
        <div className="@container">
            <div className="grid gap-4 @2xl:grid-cols-2">
                {/* List */}
                <section className={cn(surface, "flex flex-col gap-3 bg-linear-180 from-gray-100/50")} aria-label="Bookings">
                    <div className="flex items-baseline justify-between">
                        <h2 className="text-lg font-semibold tracking-tight">Bookings</h2>
                        <span className="text-xs tabular-nums text-muted-foreground">{list.length} shown</span>
                    </div>

                    <div className="relative">
                        <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                        <input
                            type="search"
                            aria-label="Search bookings"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Search client or destination"
                            className="h-10 w-full rounded-full bg-muted pl-10 pr-10 text-sm outline-none transition focus:ring-2 focus:ring-violet-400 [&::-webkit-search-cancel-button]:hidden"
                        />
                        {query && (
                            <button
                                onClick={() => setQuery("")}
                                aria-label="Clear search"
                                className={cn("absolute right-2 top-1/2 flex size-6 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground hover:bg-black/5", focus)}
                            >
                                <X className="size-3.5" />
                            </button>
                        )}
                    </div>

                    <div role="group" aria-label="Filter by status" className="grid grid-cols-4 gap-1 rounded-full bg-muted p-1">
                        {filters.map((f) => (
                            <button
                                key={f}
                                onClick={() => setFilter(f)}
                                aria-pressed={filter === f}
                                className={cn(
                                    "flex items-center justify-center gap-1 rounded-full px-1 py-1.5 text-xs font-medium capitalize transition motion-reduce:transition-none",
                                    focus,
                                    filter === f ? "bg-card shadow-sm" : "text-muted-foreground hover:text-foreground"
                                )}
                            >
                                {f}
                                <span className="tabular-nums text-[10px] text-muted-foreground">{counts[f]}</span>
                            </button>
                        ))}
                    </div>

                    <ul className="-mx-1 max-h-[32rem] space-y-1 overflow-y-auto px-1">
                        {list.length === 0 && (
                            <li className="flex flex-col items-center gap-2 py-10 text-center">
                                <Inbox className="size-7 text-neutral-300" strokeWidth={1.5} />
                                <p className="text-sm text-muted-foreground">No trips match.</p>
                            </li>
                        )}
                        {list.map((t) => {
                            const on = t.id === active?.id
                            return (
                                <li key={t.id}>
                                    <button
                                        onClick={() => setActiveId(t.id)}
                                        aria-current={on}
                                        className={cn(
                                            "flex w-full items-center gap-3 rounded-2xl p-2.5 text-left transition active:scale-[0.99] motion-reduce:transition-none motion-reduce:active:scale-100",
                                            focus,
                                            on ? "bg-violet-50 ring-1 ring-violet-200" : "hover:bg-muted/70"
                                        )}
                                    >
                                        <Avatar trip={t} />
                                        <div className="min-w-0 flex-1">
                                            <p className="truncate text-sm font-medium">{t.client}</p>
                                            <p className="truncate text-xs text-muted-foreground">{t.destination}</p>
                                        </div>
                                        <div className="flex shrink-0 flex-col items-end gap-1">
                                            <span className="text-xs font-medium tabular-nums">{fmt(t.start)}</span>
                                            <span className="flex items-center gap-1 text-[11px] capitalize text-muted-foreground">
                                                <span className={cn("size-1.5 rounded-full", statusStyle[t.status].dot)} />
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
                <section className={cn(surface, "bg-linear-180 from-gray-100/50")} aria-label="Booking details" aria-live="polite">
                    {!active ? (
                        <div className="flex h-full min-h-64 flex-col items-center justify-center gap-2 text-center">
                            <Inbox className="size-8 text-neutral-300" strokeWidth={1.5} />
                            <p className="text-sm text-muted-foreground">Select a booking to see details.</p>
                        </div>
                    ) : (
                        <div className="space-y-5">
                            <header className="flex items-start justify-between gap-3">
                                <div className="flex min-w-0 items-center gap-3">
                                    <Avatar trip={active} className="size-12 text-sm" />
                                    <div className="min-w-0">
                                        <h3 className="truncate text-base font-semibold leading-tight tracking-tight">{active.client}</h3>
                                        <p className="flex items-center gap-1 text-xs text-muted-foreground">
                                            <MapPin className="size-3 shrink-0" />
                                            <span className="truncate">{active.destination}</span>
                                            <span aria-hidden>·</span>
                                            <span className="shrink-0 uppercase">#{active.id}</span>
                                        </p>
                                    </div>
                                </div>
                                <span className={cn("shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold capitalize", statusStyle[active.status].pill)}>
                                    {active.status}
                                </span>
                            </header>

                            <div className="grid grid-cols-3 gap-2">
                                {[
                                    { icon: Moon, label: "Nights", value: nights(active) },
                                    { icon: Users, label: "Guests", value: active.guests },
                                    { icon: Send, label: "Dates", value: `${fmt(active.start)} – ${fmt(active.end)}`, small: true },
                                ].map(({ icon: Icon, label, value, small }) => (
                                    <div key={label} className="rounded-2xl bg-muted/60 p-3">
                                        <Icon className="mb-2 size-4 text-violet-500" aria-hidden />
                                        <p className={cn("truncate font-semibold leading-none tabular-nums", small ? "text-sm" : "text-xl")}>{value}</p>
                                        <p className="mt-1.5 text-[11px] text-muted-foreground">{label}</p>
                                    </div>
                                ))}
                            </div>

                            <Stepper status={active.status} />

                            <dl className="divide-y divide-black/5 rounded-2xl bg-muted/60 px-4 text-sm">
                                {[
                                    ["Pickup", active.pickup],
                                    ["Guide", active.guide],
                                    ["Vehicle", active.vehicle],
                                    ["Notes", active.notes],
                                ].map(([dt, dd]) => (
                                    <div key={dt} className="grid grid-cols-[80px_1fr] gap-3 py-3">
                                        <dt className="text-muted-foreground">{dt}</dt>
                                        <dd className="min-w-0 break-words">{dd || <span className="text-muted-foreground">—</span>}</dd>
                                    </div>
                                ))}
                            </dl>

                            <div className="flex flex-wrap gap-2">
                                {active.status !== "confirmed" && (
                                    <button
                                        // TODO: wire to your confirm action
                                        className={cn("flex h-11 items-center gap-1.5 rounded-full bg-neutral-900 px-5 text-sm font-semibold text-white transition hover:bg-neutral-800 active:scale-95 motion-reduce:active:scale-100", focus)}
                                    >
                                        <Check className="size-4" /> Confirm trip
                                    </button>
                                )}
                                <button
                                    // TODO: wire to itinerary send
                                    className={cn("flex h-11 items-center gap-1.5 rounded-full bg-muted px-5 text-sm font-semibold transition hover:bg-neutral-200 active:scale-95 motion-reduce:active:scale-100", focus)}
                                >
                                    <Send className="size-4" /> Itinerary
                                </button>
                                <a
                                    href={whatsappHref(active)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={cn("flex h-11 items-center gap-1.5 rounded-full bg-emerald-100 px-5 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-200 active:scale-95 motion-reduce:active:scale-100", focus)}
                                >
                                    <MessageCircle className="size-4" /> WhatsApp
                                </a>
                            </div>
                        </div>
                    )}
                </section>
            </div>
        </div>
    )
}