import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import {
    ArrowUpRight,
    BedDouble,
    CalendarDays,
    Check,
    ChevronLeft,
    Clock3,
    DollarSign,
    Eye,
    Pencil,
    X,
} from "lucide-react"

import { getTour, listTours } from "@/lib/tours"
import { imageUrl } from "@/lib/images"
import { cn } from "@/lib/utils"
import DayByDay, { type Day } from "@/components/day-by-day"
import DeleteTour from "@/components/admin/delete-tour"
import {Suspense} from "react";

type Props = {
    params: Promise<{ slug: string }>
}

export function TourSkeleton() {
    return (
        <div className="mx-auto max-w-6xl animate-pulse space-y-8" aria-busy="true" aria-label="Loading tour">
            <div className="flex items-center gap-4">
                <div className="size-24 rounded-[28px] bg-muted" />
                <div className="space-y-2">
                    <div className="h-5 w-20 rounded-full bg-muted" />
                    <div className="h-8 w-64 rounded-lg bg-muted" />
                </div>
            </div>
            <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
                {Array.from({ length: 4 }, (_, i) => (
                    <div key={i} className="h-28 rounded-[28px] bg-muted" />
                ))}
            </div>
            <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_340px]">
                <div className="h-96 rounded-[28px] bg-muted" />
                <div className="h-96 rounded-[28px] bg-muted" />
            </div>
        </div>
    )
}

const usd = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
})

const card = "rounded-[28px] bg-card ring-1 ring-black/5 shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500"

export async function generateStaticParams() {
    const { tours } = await listTours({ limit: 100 })
    return tours.map((tour) => ({ slug: tour.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params
    const tour = await getTour(slug)
    if (!tour) return {}
    return {
        title: `${tour.name} | Tour Management`,
        description: `Manage ${tour.name}`,
    }
}

/* ---------- building blocks ---------- */

function Section({
                     title,
                     count,
                     children,
                 }: {
    title: string
    count?: number
    children: React.ReactNode
}) {
    return (
        <section className="space-y-2">
            <h2 className="px-4 text-[13px] font-medium uppercase tracking-wide text-muted-foreground">
                {title}
                {count !== undefined && <span className="ml-1.5 tabular-nums text-neutral-400">{count}</span>}
            </h2>
            <div className={cn(card, "p-5")}>{children}</div>
        </section>
    )
}

function Stat({
                  label,
                  value,
                  hint,
                  icon: Icon,
                  tint,
              }: {
    label: string
    value: string | number
    hint: string
    icon: React.ComponentType<{ className?: string }>
    tint: string
}) {
    return (
        <div className={cn(card, "flex flex-col gap-4 p-4")}>
            <div className="flex items-center gap-2.5">
                <span className={cn("flex size-8 items-center justify-center rounded-[10px]", tint)}>
                    <Icon className="size-4" aria-hidden />
                </span>
                <p className="flex-1 truncate text-[13px] font-medium text-muted-foreground">{label}</p>
            </div>
            <div>
                <p className="truncate text-2xl font-semibold leading-none tracking-tight tabular-nums">{value}</p>
                <p className="mt-1.5 text-xs text-muted-foreground">{hint}</p>
            </div>
        </div>
    )
}

function Detail({ label, value, mono }: { label: string; value?: string | number | null; mono?: boolean }) {
    const empty = value === undefined || value === null || value === ""
    return (
        <div className="flex items-start justify-between gap-4 px-4 py-3 text-sm">
            <dt className="shrink-0 text-muted-foreground">{label}</dt>
            <dd className={cn("min-w-0 break-words text-right font-medium", mono && "truncate font-mono text-xs")}>
                {empty ? <span className="text-muted-foreground">—</span> : value}
            </dd>
        </div>
    )
}

function Checklist({
                       items,
                       icon: Icon,
                       tone,
                   }: {
    items: string[]
    icon: React.ComponentType<{ className?: string }>
    tone: string
}) {
    return (
        <ul className="space-y-2.5">
            {items.map((item, i) => (
                <li key={`${item}-${i}`} className="flex items-start gap-2.5 text-sm">
                    <Icon className={cn("mt-0.5 size-4 shrink-0", tone)} aria-hidden />
                    <span>{item}</span>
                </li>
            ))}
        </ul>
    )
}

function Empty({ href, children }: { href: string; children: React.ReactNode }) {
    return (
        <p className="text-sm text-muted-foreground">
            {children}{" "}
            <Link href={href} className={cn("rounded-md font-medium text-violet-600 hover:underline", focus)}>
                Add
            </Link>
        </p>
    )
}

/* ---------- page ---------- */

async function TourAdminContent({ params }: Props) {
    const { slug } = await params
    const tour = await getTour(slug)
    if (!tour) notFound()

    const days = (tour.days ?? []) as Day[]
    const route = [...new Set(days.map((d) => d.location).filter(Boolean))] as string[]
    const accommodation = (tour.accommodation ?? []) as string[]
    const gallery = [...new Set([tour.cover_image, ...(tour.gallery ?? [])])].filter(Boolean) as string[]

    const editHref = `/admin/tours/${tour.slug}/edit`
    const liveHref = `/tours/${tour.slug}`

    return (
        <div className="mx-auto max-w-7xl space-y-8">
            {/* Header */}
            <header className="space-y-4">
                <Link
                    href="/admin/tours"
                    className={cn("-ml-1 inline-flex items-center rounded-md text-sm font-medium text-violet-600 hover:underline", focus)}
                >
                    <ChevronLeft className="size-4" aria-hidden /> Tours
                </Link>

                <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                    <div className="flex min-w-0 items-center gap-4">
                        <div className="relative size-24 shrink-0 overflow-hidden rounded-[28px] bg-muted ring-1 ring-black/5">
                            {tour.cover_image && (
                                <Image
                                    src={imageUrl(tour.cover_image, 300)}
                                    alt=""
                                    fill
                                    sizes="96px"
                                    className="object-cover"
                                />
                            )}
                        </div>
                        <div className="min-w-0 space-y-1.5">
                            {tour.type && (
                                <span className="inline-flex rounded-full bg-violet-100 px-2.5 py-1 text-[11px] font-semibold capitalize text-violet-700">
                                    {tour.type}
                                </span>
                            )}
                            <h1 className="truncate text-3xl font-semibold tracking-tight">{tour.name}</h1>
                            {route.length > 0 && (
                                <p className="truncate text-sm text-muted-foreground">{route.join(" · ")}</p>
                            )}
                        </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                        <Link
                            href={liveHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={cn(
                                "flex h-11 items-center gap-1.5 rounded-full bg-muted px-5 text-sm font-semibold transition hover:bg-neutral-200 active:scale-95 motion-reduce:transition-none motion-reduce:active:scale-100",
                                focus
                            )}
                        >
                            View live <ArrowUpRight className="size-4" aria-hidden />
                        </Link>
                        <Link
                            href={editHref}
                            className={cn(
                                "flex h-11 items-center gap-1.5 rounded-full bg-neutral-900 px-5 text-sm font-semibold text-white transition hover:bg-neutral-800 active:scale-95 motion-reduce:transition-none motion-reduce:active:scale-100",
                                focus
                            )}
                        >
                            <Pencil className="size-4" aria-hidden /> Edit
                        </Link>
                    </div>
                </div>
            </header>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
                <Stat label="Price" value={usd.format(tour.price)} hint="Per person" icon={DollarSign} tint="bg-violet-100 text-violet-600" />
                <Stat label="Duration" value={tour.duration || "—"} hint="Tour length" icon={Clock3} tint="bg-sky-100 text-sky-600" />
                <Stat label="Itinerary" value={days.length} hint={days.length === 1 ? "Programmed day" : "Programmed days"} icon={CalendarDays} tint="bg-emerald-100 text-emerald-600" />
                <Stat label="Views" value={(tour.views ?? 0).toLocaleString("en-KE")} hint="Public page views" icon={Eye} tint="bg-amber-100 text-amber-600" />
            </div>

            <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_340px]">
                {/* Main column */}
                <div className="min-w-0 space-y-8">
                    <Section title="Overview">
                        {tour.summary || tour.overview ? (
                            <div className="space-y-5">
                                {tour.summary && (
                                    <div className="space-y-1.5">
                                        <p className="text-xs font-medium text-muted-foreground">Card summary</p>
                                        <p className="text-[17px] font-medium leading-relaxed">{tour.summary}</p>
                                    </div>
                                )}
                                {tour.overview && (
                                    <div className={cn("space-y-1.5", tour.summary && "border-t border-black/5 pt-5")}>
                                        <p className="text-xs font-medium text-muted-foreground">Full overview</p>
                                        <p className="whitespace-pre-line text-[15px] leading-relaxed text-muted-foreground">
                                            {tour.overview}
                                        </p>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <Empty href={editHref}>No summary or overview yet.</Empty>
                        )}
                    </Section>

                    <Section title="Itinerary" count={days.length}>
                        {days.length > 0 ? <DayByDay days={days} /> : <Empty href={editHref}>No days added yet.</Empty>}
                    </Section>

                    <Section title="Highlights" count={tour.highlights?.length ?? 0}>
                        {tour.highlights?.length ? (
                            <Checklist items={tour.highlights} icon={Check} tone="text-violet-500" />
                        ) : (
                            <Empty href={editHref}>No highlights yet.</Empty>
                        )}
                    </Section>

                    <Section title="What's included">
                        <div className="grid gap-8 md:grid-cols-2">
                            <div className="space-y-3">
                                <h3 className="text-sm font-semibold">Included</h3>
                                {tour.inclusions?.length ? (
                                    <Checklist items={tour.inclusions} icon={Check} tone="text-emerald-600" />
                                ) : (
                                    <Empty href={editHref}>Nothing listed.</Empty>
                                )}
                            </div>
                            <div className="space-y-3">
                                <h3 className="text-sm font-semibold">Not included</h3>
                                {tour.exclusions?.length ? (
                                    <Checklist items={tour.exclusions} icon={X} tone="text-rose-500" />
                                ) : (
                                    <Empty href={editHref}>Nothing listed.</Empty>
                                )}
                            </div>
                        </div>
                    </Section>

                    <Section title="Gallery" count={gallery.length}>
                        {gallery.length > 0 ? (
                            <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
                                {gallery.map((image, i) => (
                                    <div
                                        key={`${image}-${i}`}
                                        className={cn(
                                            "group relative overflow-hidden rounded-2xl bg-muted",
                                            i === 0 ? "col-span-2 aspect-[16/9]" : "aspect-[4/3]"
                                        )}
                                    >
                                        <Image
                                            src={imageUrl(image, 1000)}
                                            alt={`${tour.name}, photo ${i + 1}`}
                                            fill
                                            sizes="(min-width: 768px) 33vw, 50vw"
                                            className="object-cover transition duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                                        />
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <Empty href={editHref}>No photos yet.</Empty>
                        )}
                    </Section>
                </div>

                {/* Sidebar */}
                <aside className="min-w-0 space-y-8">
                    <section className="space-y-2">
                        <h2 className="px-4 text-[13px] font-medium uppercase tracking-wide text-muted-foreground">Details</h2>
                        <dl className={cn(card, "divide-y divide-black/5 overflow-hidden")}>
                            <Detail label="Type" value={tour.type} />
                            <Detail label="Duration" value={tour.duration} />
                            <Detail label="Transport" value={tour.transport} />
                            <Detail label="Best season" value={tour.best_season?.join(", ")} />
                            <Detail label="Slug" value={tour.slug} mono />
                            <Detail label="ID" value={tour.$id} mono />
                        </dl>
                    </section>

                    <Section title="Route" count={route.length}>
                        {route.length > 0 ? (
                            <ol className="space-y-3">
                                {route.map((location, i) => (
                                    <li key={location} className="flex items-center gap-3 text-sm">
                                        <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-violet-100 text-xs font-semibold tabular-nums text-violet-700">
                                            {i + 1}
                                        </span>
                                        {location}
                                    </li>
                                ))}
                            </ol>
                        ) : (
                            <Empty href={editHref}>No locations in the itinerary.</Empty>
                        )}
                    </Section>

                    <Section title="Accommodation">
                        {accommodation.length > 0 ? (
                            <Checklist items={accommodation} icon={BedDouble} tone="text-neutral-400" />
                        ) : (
                            <Empty href={editHref}>Not specified.</Empty>
                        )}
                    </Section>

                    <Section title="Tags">
                        {tour.tags?.length ? (
                            <div className="flex flex-wrap gap-2">
                                {tour.tags.map((tag: string) => (
                                    <span key={tag} className="rounded-full bg-muted px-3 py-1.5 text-xs font-medium">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        ) : (
                            <Empty href={editHref}>No tags yet.</Empty>
                        )}
                    </Section>
                </aside>
            </div>

            <Section title="Danger zone">
                <div className="flex items-center justify-between">
                    <h1 className={'text-base text-red-400 font-medium'}>Irreversible itinerary action</h1>
                    <DeleteTour rowId={tour.$id} name={tour.name} />

                </div>

            </Section>
        </div>
    )
}

export default function TourAdminPage({ params }: Props) {
    return (
        <Suspense fallback={<TourSkeleton />}>
            <TourAdminContent params={params} />
        </Suspense>
    )
}