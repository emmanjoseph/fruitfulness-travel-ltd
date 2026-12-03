// components/admin/tour-preview.tsx
"use client"

import { useEffect, useState } from "react"
import { useWatch, type Control } from "react-hook-form"
import { ArrowUpRight, Check, ImagePlus, MapPin, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { imageUrl } from "@/lib/images"
import type { TourFormValues } from "@/lib/tour-schema"

const R = 38
const N = 88
// same inverse-corner trick as TourCard, but filled with the panel colour
const fillet = {
    width: R,
    height: R,
    background: `radial-gradient(circle at 0 0, transparent ${R}px, var(--card) ${R}px)`,
}

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })
const lines = (s?: string) => (s ?? "").split("\n").map((x) => x.trim()).filter(Boolean)

const Ph = ({ children }: { children: React.ReactNode }) => <span className="text-neutral-300">{children}</span>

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

/* ---------- card tab ---------- */

function CardPreview({ v, src }: { v: Partial<TourFormValues>; src: string | null }) {
    const tags = lines(v.tags).slice(0, 3)
    const price = v.price && /^\d+$/.test(v.price) ? `From ${usd.format(Number(v.price))}` : null

    return (
        <div className="space-y-3">
            <div className="relative overflow-hidden rounded-[38px] bg-muted">
                {src ? (
                    // plain <img>: next/image would throw for hosts that aren't whitelisted while typing a URL
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={src} alt="" className="h-[300px] w-full object-cover" />
                ) : (
                    <div className="flex h-[300px] items-center justify-center text-neutral-300">
                        <ImagePlus className="size-10" strokeWidth={1.5} aria-hidden />
                    </div>
                )}

                <div
                    className="absolute bottom-0 right-0 flex items-center justify-center rounded-tl-[38px] bg-card"
                    style={{ width: N, height: N }}
                >
                    <span className="flex size-16 items-center justify-center rounded-full bg-neutral-800 text-white">
                        <ArrowUpRight size={22} aria-hidden />
                    </span>
                </div>
                <div className="absolute right-0" style={{ ...fillet, bottom: N }} />
                <div className="absolute bottom-0" style={{ ...fillet, right: N }} />
            </div>

            <div className="space-y-2 px-1">
                <h3 className="truncate text-lg font-semibold text-neutral-900">
                    {v.name?.trim() || <Ph>Tour name</Ph>}
                </h3>
                <p className="line-clamp-2 text-sm text-neutral-500">
                    {v.summary?.trim() || <Ph>A short summary shown on the card.</Ph>}
                </p>
                {tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-1">
                        {tags.map((t) => (
                            <span key={t} className="rounded-full bg-neutral-800 px-3 py-1 text-[11px] font-medium uppercase text-white">
                                {t}
                            </span>
                        ))}
                    </div>
                )}
                <p className="text-sm font-semibold text-neutral-900">{price ?? <Ph>From $—</Ph>}</p>
            </div>
        </div>
    )
}

/* ---------- page tab ---------- */

function List({ items, icon: Icon, tone }: { items: string[]; icon: typeof Check; tone: string }) {
    return (
        <ul className="space-y-1.5">
            {items.map((x) => (
                <li key={x} className="flex gap-2 text-sm">
                    <Icon className={cn("mt-0.5 size-4 shrink-0", tone)} aria-hidden />
                    <span>{x}</span>
                </li>
            ))}
        </ul>
    )
}

function PagePreview({ v, src }: { v: Partial<TourFormValues>; src: string | null }) {
    const days = (v.daily_programs ?? []).filter(Boolean)
    const highlights = lines(v.highlights)
    const included = lines(v.inclusions)
    const excluded = lines(v.exclusions)
    const stay = lines(v.accommodation)
    const seasons = lines(v.best_season)
    const facts = [v.type?.trim(), v.duration?.trim(), v.transport?.trim(), seasons.join(", ")].filter(Boolean) as string[]

    return (
        <div className="space-y-6">
            {src && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={src} alt="" className="h-44 w-full rounded-3xl object-cover" />
            )}

            <div className="space-y-3">
                <h3 className="text-2xl font-semibold tracking-tight">{v.name?.trim() || <Ph>Tour name</Ph>}</h3>
                {facts.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                        {facts.map((f) => (
                            <span key={f} className="rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-neutral-600">{f}</span>
                        ))}
                    </div>
                )}
                <p className="whitespace-pre-line text-sm leading-relaxed text-neutral-600">
                    {v.overview?.trim() || <Ph>The overview appears here.</Ph>}
                </p>
            </div>

            {highlights.length > 0 && (
                <div className="space-y-2">
                    <h4 className="text-sm font-semibold">Highlights</h4>
                    <List items={highlights} icon={Check} tone="text-violet-500" />
                </div>
            )}

            {(included.length > 0 || excluded.length > 0) && (
                <div className="grid gap-5 sm:grid-cols-2">
                    {included.length > 0 && (
                        <div className="space-y-2">
                            <h4 className="text-sm font-semibold">Included</h4>
                            <List items={included} icon={Check} tone="text-emerald-500" />
                        </div>
                    )}
                    {excluded.length > 0 && (
                        <div className="space-y-2">
                            <h4 className="text-sm font-semibold">Not included</h4>
                            <List items={excluded} icon={X} tone="text-rose-500" />
                        </div>
                    )}
                </div>
            )}

            {stay.length > 0 && (
                <div className="space-y-2">
                    <h4 className="text-sm font-semibold">Accommodation</h4>
                    <List items={stay} icon={Check} tone="text-neutral-400" />
                </div>
            )}

            <div className="space-y-3">
                <h4 className="text-sm font-semibold">Itinerary</h4>
                {days.length === 0 ? (
                    <p className="text-sm"><Ph>Days appear here as you add them.</Ph></p>
                ) : (
                    <ol className="space-y-5 border-l border-dashed border-neutral-200 pl-5">
                        {days.map((d, i) => (
                            <li key={i} className="relative">
                                <span className="absolute -left-[26px] top-1.5 size-2.5 rounded-full border-2 border-white bg-violet-500" />
                                <p className="text-xs font-medium text-violet-600">Day {i + 1}</p>
                                <p className="font-medium">{d?.title?.trim() || <Ph>Day title</Ph>}</p>
                                {d?.location?.trim() && (
                                    <p className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
                                        <MapPin className="size-3" aria-hidden /> {d.location}
                                    </p>
                                )}
                                <p className="mt-1 text-sm text-neutral-600">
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
            className="rounded-[32px] bg-card p-4 ring-1 ring-black/5 shadow-[0_1px_2px_rgba(0,0,0,0.04)] xl:max-h-[calc(100dvh-7.5rem)] xl:overflow-y-auto"
        >
            <header className="mb-4 flex items-center justify-between gap-2">
                <p className="text-[11px] font-medium uppercase tracking-wider text-neutral-400">Live preview</p>
                <div role="group" aria-label="Preview type" className="grid grid-cols-2 gap-1 rounded-full bg-muted p-1">
                    {tabs.map((t) => (
                        <button
                            key={t.id}
                            type="button"
                            onClick={() => setTab(t.id)}
                            aria-pressed={tab === t.id}
                            className={cn(
                                "rounded-full px-4 py-1.5 text-xs font-semibold transition motion-reduce:transition-none",
                                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500",
                                tab === t.id ? "bg-card shadow-sm" : "text-muted-foreground hover:text-foreground"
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