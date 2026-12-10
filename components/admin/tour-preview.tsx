// components/admin/tour-preview.tsx
"use client"

import { useEffect, useState } from "react"
import { useWatch, type Control } from "react-hook-form"
import { ArrowUpRight, Check, Clock, ImagePlus, MapPin, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { imageUrl } from "@/lib/images"
import type { TourFormValues } from "@/lib/tour-schema"
import { display, serif, sans, mono } from "@/lib/fonts"

const R = 32 // image corner radius (same as TourCard)
const N = 80 // notch size (same as TourCard)
const SURFACE = "#22211e" // the panel colour: the notch and corners are painted with it

const fillet = {
    width: R,
    height: R,
    background: `radial-gradient(circle at 0 0, transparent ${R}px, ${SURFACE} ${R}px)`,
}

const fDisplay = "font-[family-name:var(--font-display)]"
const fSerif = "font-[family-name:var(--font-serif)]"
const fSans = "font-[family-name:var(--font-sans)]"
const label =
    "font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase leading-[1.4] tracking-[0.04em]"

const badge = `${label} rounded-[40px] bg-[#0d0d0b]/55 px-3 py-1.5 text-[#efece4] backdrop-blur`

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })
const lines = (s?: string) => (s ?? "").split("\n").map((x) => x.trim()).filter(Boolean)

const Ph = ({ children }: { children: React.ReactNode }) => (
    <span className="text-[#efece4]/30">{children}</span>
)

// avoid requesting an image on every keystroke while a file ID is being typed
function useDebounced<T>(value: T, ms = 400) {
    const [v, setV] = useState(value)
    useEffect(() => {
        const t = setTimeout(() => setV(value), ms)
        return () => clearTimeout(t)
    }, [value, ms])
    return v
}

function coverSrc(v: string) {
    if (!v) return null
    if (/^https?:\/\//i.test(v)) return v
    try { return imageUrl(v) } catch { return null }
}

/* ---------- tiers ---------- */

const TIERS = [
    { key: "budget", label: "Budget" },
    { key: "luxury", label: "Luxury" },
] as const

function readTiers(v: Partial<TourFormValues>) {
    const tiers = TIERS.map((t) => {
        const tier = v.transport_tiers?.[t.key]
        const price = (tier?.price ?? "").trim()
        return {
            ...t,
            vehicle: (tier?.vehicle ?? "").trim(),
            price: /^\d+$/.test(price) ? Number(price) : null,
        }
    })
    const offered = tiers.filter((t) => t.price !== null)
    const from = offered.length ? Math.min(...offered.map((t) => t.price as number)) : null
    return { tiers, offered, from }
}

/* ---------- card tab ---------- */

function CardPreview({ v, src }: { v: Partial<TourFormValues>; src: string | null }) {
    const tags = lines(v.tags).slice(0, 3)
    const { offered, from } = readTiers(v)
    const type = v.type?.trim() ? v.type.trim()[0].toUpperCase() + v.type.trim().slice(1) : ""
    const duration = v.duration?.trim()
    const route = [
        ...new Set((v.daily_programs ?? []).map((d) => d?.location?.trim()).filter(Boolean)),
    ] as string[]

    return (
        <div className="space-y-4">
            <div className="relative overflow-hidden" style={{ borderRadius: R }}>
                {src ? (
                    // plain <img>: next/image would throw for hosts that aren't whitelisted while typing a URL
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={src} alt="" className="aspect-[4/5] w-full object-cover" />
                ) : (
                    <div className="flex aspect-[4/5] w-full items-center justify-center bg-[#0d0d0b] text-[#efece4]/30">
                        <ImagePlus className="size-10" strokeWidth={1.5} aria-hidden />
                    </div>
                )}

                {/* legibility for the route strip */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#0d0d0b]/70 to-transparent" />

                {/* top row: type and duration */}
                <div className="pointer-events-none absolute inset-x-4 top-4 flex items-start justify-between gap-2">
                    {type ? <span className={badge}>{type}</span> : <span />}
                    {duration && (
                        <span className={`${badge} flex items-center gap-1.5`}>
                            <Clock size={12} aria-hidden /> {duration}
                        </span>
                    )}
                </div>

                {/* where the trip goes */}
                {route.length > 0 && (
                    <div
                        className="pointer-events-none absolute bottom-5 left-5 flex items-center gap-1.5 text-[#efece4]"
                        style={{ maxWidth: `calc(100% - ${N + 28}px)` }}
                    >
                        <MapPin size={14} className="shrink-0 text-[#ff3d17]" aria-hidden />
                        <span className={`${label} truncate`}>{route.slice(0, 2).join(" · ")}</span>
                    </div>
                )}

                {/* notch + inverse corners */}
                <div
                    className="pointer-events-none absolute bottom-0 right-0 flex items-center justify-center"
                    style={{ width: N, height: N, background: SURFACE, borderTopLeftRadius: R }}
                >
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#ff3d17] text-[#0d0d0b]">
                        <ArrowUpRight size={22} aria-hidden />
                    </span>
                </div>
                <div className="pointer-events-none absolute right-0" style={{ ...fillet, bottom: N }} />
                <div className="pointer-events-none absolute bottom-0" style={{ ...fillet, right: N }} />
            </div>

            <div className="space-y-3 px-1 text-[#efece4]">
                <h3 className={`${fSerif} truncate text-[28px] leading-[1.05] tracking-[-0.01em]`}>
                    {v.name?.trim() || <Ph>Tour name</Ph>}
                </h3>
                <p className={`${fSans} line-clamp-2 text-[15px] leading-normal text-[#efece4]/70`}>
                    {v.summary?.trim() || <Ph>A short summary shown on the card.</Ph>}
                </p>

                {tags.length > 0 && (
                    <div className="flex flex-wrap items-center gap-2">
                        {tags.map((t) => (
                            <span
                                key={t}
                                className={`${label} rounded-[40px] border border-[#efece4]/15 px-3 py-1 text-[#efece4]/60`}
                            >
                                {t}
                            </span>
                        ))}
                    </div>
                )}

                <div className="flex items-end justify-between gap-4 border-t border-[#efece4]/15 pt-4">
                    <span className={`${label} text-[#efece4]/60`}>
                        {offered.length > 0 ? offered.map((t) => t.label).join(" · ") : <Ph>Transport tiers</Ph>}
                    </span>
                    <span className="flex items-baseline gap-2">
                        <span className={`${label} text-[#efece4]/60`}>From</span>
                        <span className={`${fDisplay} text-[40px] font-black leading-[0.85] tracking-[-0.01em]`}>
                            {from !== null ? usd.format(from) : <Ph>$—</Ph>}
                        </span>
                        <span className={`${label} text-[#ff3d17]`}>pp</span>
                    </span>
                </div>
            </div>
        </div>
    )
}

/* ---------- page tab ---------- */

function List({ items, icon: Icon, tone }: { items: string[]; icon: typeof Check; tone: string }) {
    return (
        <ul className="space-y-2">
            {items.map((x) => (
                <li key={x} className={`${fSans} flex gap-2.5 text-[15px] leading-[1.4] text-[#efece4]/85`}>
                    <Icon className={cn("mt-0.5 size-4 shrink-0", tone)} aria-hidden />
                    <span>{x}</span>
                </li>
            ))}
        </ul>
    )
}

const H = ({ children }: { children: React.ReactNode }) => (
    <h4 className={`${label} text-[#efece4]/60`}>{children}</h4>
)

function PagePreview({ v, src }: { v: Partial<TourFormValues>; src: string | null }) {
    const days = (v.daily_programs ?? []).filter(Boolean)
    const highlights = lines(v.highlights)
    const included = lines(v.inclusions)
    const excluded = lines(v.exclusions)
    const stay = lines(v.accommodation)
    const seasons = lines(v.best_season)
    const { tiers, from } = readTiers(v)
    const facts = [v.type?.trim(), v.duration?.trim(), seasons.join(", ")].filter(Boolean) as string[]

    return (
        <div className="space-y-7 text-[#efece4]">
            {src && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={src} alt="" className="h-44 w-full rounded-[4px] object-cover" />
            )}

            <div className="space-y-4">
                <h3 className={`${fSerif} text-[36px] leading-[1.02] tracking-[-0.01em]`}>
                    {v.name?.trim() || <Ph>Tour name</Ph>}
                </h3>
                {facts.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                        {facts.map((f) => (
                            <span
                                key={f}
                                className={`${label} rounded-[40px] border border-[#efece4]/15 px-3 py-1 text-[#efece4]/70`}
                            >
                                {f}
                            </span>
                        ))}
                    </div>
                )}
                <p className={`${fSans} whitespace-pre-line text-[15px] leading-[1.55] text-[#efece4]/70`}>
                    {v.overview?.trim() || <Ph>The overview appears here.</Ph>}
                </p>
            </div>

            {/* Transport & pricing */}
            <div className="space-y-3">
                <H>Transport & pricing</H>
                <div className="border-b border-[#efece4]/15">
                    {tiers.map((t) => {
                        const isFrom = t.price !== null && t.price === from
                        return (
                            <div
                                key={t.key}
                                className="grid grid-cols-[72px_1fr_auto] items-baseline gap-3 border-t border-[#efece4]/15 py-3.5"
                            >
                                <span className={`${label} ${t.price !== null ? "text-[#efece4]/60" : "text-[#efece4]/30"}`}>
                                    {t.label}
                                </span>
                                <span className={`${fSerif} text-[22px] leading-[1.1]`}>
                                    {t.vehicle || <Ph>Vehicle</Ph>}
                                </span>
                                <span className="text-right">
                                    {t.price !== null ? (
                                        <>
                                            <span className={`${fDisplay} text-[30px] font-black leading-none tabular-nums`}>
                                                {usd.format(t.price)}
                                            </span>
                                            {isFrom && (
                                                <span className={`${label} ml-2 text-[#ff3d17]`}>From</span>
                                            )}
                                        </>
                                    ) : (
                                        <span className={`${label} text-[#efece4]/30`}>Not offered</span>
                                    )}
                                </span>
                            </div>
                        )
                    })}
                </div>
            </div>

            {highlights.length > 0 && (
                <div className="space-y-3">
                    <H>Highlights</H>
                    <List items={highlights} icon={Check} tone="text-[#ff3d17]" />
                </div>
            )}

            {(included.length > 0 || excluded.length > 0) && (
                <div className="grid gap-6 sm:grid-cols-2">
                    {included.length > 0 && (
                        <div className="space-y-3">
                            <H>Included</H>
                            <List items={included} icon={Check} tone="text-[#efece4]" />
                        </div>
                    )}
                    {excluded.length > 0 && (
                        <div className="space-y-3">
                            <H>Not included</H>
                            <List items={excluded} icon={X} tone="text-[#ff3d17]" />
                        </div>
                    )}
                </div>
            )}

            {stay.length > 0 && (
                <div className="space-y-3">
                    <H>Accommodation</H>
                    <List items={stay} icon={Check} tone="text-[#efece4]/50" />
                </div>
            )}

            <div className="space-y-4">
                <H>Itinerary</H>
                {days.length === 0 ? (
                    <p className={`${fSans} text-[15px]`}>
                        <Ph>Days appear here as you add them.</Ph>
                    </p>
                ) : (
                    <ol className="space-y-6 border-l border-dashed border-[#efece4]/25 pl-5">
                        {days.map((d, i) => (
                            <li key={i} className="relative">
                                <span className="absolute -left-[26px] top-1.5 size-2.5 rounded-full border-2 border-[#22211e] bg-[#ff3d17]" />
                                <p className={`${label} text-[#ff3d17]`}>Day {String(i + 1).padStart(2, "0")}</p>
                                <p className={`${fSerif} text-[22px] leading-[1.1] tracking-[-0.01em]`}>
                                    {d?.title?.trim() || <Ph>Day title</Ph>}
                                </p>
                                {d?.location?.trim() && (
                                    <p className={`${label} mt-1 flex items-center gap-1 text-[#efece4]/60`}>
                                        <MapPin className="size-3" aria-hidden /> {d.location}
                                    </p>
                                )}
                                <p className={`${fSans} mt-1.5 text-[15px] leading-[1.5] text-[#efece4]/70`}>
                                    {d?.description?.trim() || <Ph>What happens this day.</Ph>}
                                </p>
                            </li>
                        ))}
                    </ol>
                )}
            </div>
        </div>
    )
}

/* ---------- panel ---------- */

const tabs = [
    { id: "card", label: "Card" },
    { id: "page", label: "Page" },
] as const

export default function TourPreview({ control }: { control: Control<TourFormValues> }) {
    const v = useWatch({ control }) as Partial<TourFormValues>
    const [tab, setTab] = useState<(typeof tabs)[number]["id"]>("card")
    const src = coverSrc(useDebounced((v.cover_image ?? "").trim()))

    return (
        <section
            aria-label="Live preview"
            className={`${display.variable} ${serif.variable} ${sans.variable} ${mono.variable} rounded-[4px] bg-[#22211e] p-4 text-[#efece4] xl:max-h-[calc(100dvh-7.5rem)] xl:overflow-y-auto`}
        >
            <header className="mb-5 flex items-center justify-between gap-2">
                <p className={`${label} text-[#efece4]/60`}>Live preview</p>
                <div role="group" aria-label="Preview type" className="grid grid-cols-2 gap-1 rounded-full bg-[#0d0d0b] p-1">
                    {tabs.map((t) => (
                        <button
                            key={t.id}
                            type="button"
                            onClick={() => setTab(t.id)}
                            aria-pressed={tab === t.id}
                            className={cn(
                                label,
                                "rounded-full px-4 py-2 transition motion-reduce:transition-none",
                                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff3d17]",
                                tab === t.id
                                    ? "bg-[#efece4] text-[#0d0d0b]"
                                    : "text-[#efece4]/60 hover:text-[#efece4]"
                            )}
                        >
                            {t.label}
                        </button>
                    ))}
                </div>
            </header>

            {tab === "card" ? <CardPreview v={v} src={src} /> : <PagePreview v={v} src={src} />}
        </section>
    )
}