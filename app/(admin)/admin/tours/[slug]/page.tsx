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
import { Suspense } from "react"

type Props = {
    params: Promise<{ slug: string }>
}

const fDisplay = "font-[family-name:var(--font-display)]"
const fSerif = "font-[family-name:var(--font-serif)]"
const fSans = "font-[family-name:var(--font-sans)]"
const fMono = "font-[family-name:var(--font-mono)]"

const hairline = "border-[rgba(239,236,228,0.16)]"
const card = `rounded-[4px] border ${hairline} bg-[rgba(239,236,228,0.03)]`
const caption = `${fMono} text-xs font-medium uppercase tracking-[0.04em] text-[rgba(239,236,228,0.6)]`
const muted = "text-[rgba(239,236,228,0.6)]"
const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF3D17]"
const pill = `${fSans} flex h-11 items-center gap-1.5 rounded-[40px] px-5 text-sm font-medium tracking-[-0.01em] transition active:scale-95 motion-reduce:transition-none motion-reduce:active:scale-100`

const usd = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
})

export function TourSkeleton() {
    const bone = "bg-[rgba(239,236,228,0.08)]"
    return (
        <div className="mx-auto max-w-6xl animate-pulse space-y-8" aria-busy="true" aria-label="Loading tour">
            <div className="flex items-center gap-4">
                <div className={`size-24 rounded-[4px] ${bone}`} />
                <div className="space-y-2">
                    <div className={`h-5 w-20 rounded-full ${bone}`} />
                    <div className={`h-8 w-64 rounded-[4px] ${bone}`} />
                </div>
            </div>
            <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
                {Array.from({ length: 4 }, (_, i) => (
                    <div key={i} className={`h-28 rounded-[4px] ${bone}`} />
                ))}
            </div>
            <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_340px]">
                <div className={`h-96 rounded-[4px] ${bone}`} />
                <div className={`h-96 rounded-[4px] ${bone}`} />
            </div>
        </div>
    )
}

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
                     danger,
                     children,
                 }: {
    title: string
    count?: number
    danger?: boolean
    children: React.ReactNode
}) {
    return (
        <section className="space-y-3">
            <h2 className={cn(caption, "px-1")}>
                ({title})
                {count !== undefined && <span className="ml-2 tabular-nums text-[#FF3D17]">{String(count).padStart(2, "0")}</span>}
            </h2>
            <div className={cn(card, "p-5", danger && "border-[#FF3D17]/40")}>{children}</div>
        </section>
    )
}

function Stat({
                  label,
                  value,
                  hint,
                  icon: Icon,
              }: {
    label: string
    value: string | number
    hint: string
    icon: React.ComponentType<{ className?: string }>
}) {
    return (
        <div className={cn(card, "flex flex-col gap-5 p-5")}>
            <div className="flex items-center justify-between gap-2">
                <p className={cn(caption, "truncate")}>({label})</p>
                <Icon className="size-4 shrink-0 text-[#FF3D17]" aria-hidden />
            </div>
            <div>
                <p className={`${fDisplay} truncate text-[48px] font-black leading-[0.85] tracking-[-0.01em] tabular-nums`}>
                    {value}
                </p>
                <p className={`${fSans} mt-2 text-xs ${muted}`}>{hint}</p>
            </div>
        </div>
    )
}

function Detail({ label, value, mono }: { label: string; value?: string | number | null; mono?: boolean }) {
    const empty = value === undefined || value === null || value === ""
    return (
        <div className="flex items-start justify-between gap-4 px-5 py-3.5">
            <dt className={cn(caption, "shrink-0 pt-0.5")}>{label}</dt>
            <dd
                className={cn(
                    fSans,
                    "min-w-0 break-words text-right text-sm font-medium",
                    mono && `${fMono} truncate text-xs`
                )}
            >
                {empty ? <span className={muted}>—</span> : value}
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
        <ul>
            {items.map((item, i) => (
                <li
                    key={`${item}-${i}`}
                    className={`${fSans} flex items-start gap-3 border-t ${hairline} py-3 text-[15px] leading-normal first:border-t-0 first:pt-0 last:pb-0`}
                >
                    <Icon className={cn("mt-1 size-4 shrink-0", tone)} aria-hidden />
                    <span className="text-[rgba(239,236,228,0.85)]">{item}</span>
                </li>
            ))}
        </ul>
    )
}

function Empty({ href, children }: { href: string; children: React.ReactNode }) {
    return (
        <p className={`${fSans} text-sm ${muted}`}>
            {children}{" "}
            <Link href={href} className={cn("rounded-[4px] font-medium text-[#FF3D17] underline underline-offset-4 hover:text-[#EFECE4]", focus)}>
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
        <div className="mx-auto max-w-7xl space-y-10 text-[#EFECE4]">
            {/* Header */}
            <header className="space-y-5">
                <Link
                    href="/admin/tours"
                    className={cn(caption, "-ml-1 inline-flex items-center rounded-[4px] transition-colors hover:text-[#EFECE4]", focus)}
                >
                    <ChevronLeft className="size-4" aria-hidden /> Tours
                </Link>

                <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                    <div className="flex min-w-0 items-center gap-5">
                        <div className={`relative size-24 shrink-0 overflow-hidden rounded-[4px] border ${hairline} bg-[rgba(239,236,228,0.06)]`}>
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
                        <div className="min-w-0 space-y-2">
                            {tour.type && (
                                <span className={`${caption} inline-flex rounded-[40px] border ${hairline} px-3 py-1`}>
                                    {tour.type}
                                </span>
                            )}
                            <h1 className={`${fDisplay} truncate text-[clamp(36px,5vw,64px)] font-black uppercase leading-[0.9] tracking-[-0.01em]`}>
                                {tour.name}
                            </h1>
                            {route.length > 0 && (
                                <p className={cn(caption, "truncate")}>{route.join(" · ")}</p>
                            )}
                        </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                        <Link
                            href={liveHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={cn(pill, `border ${hairline} text-[#EFECE4] hover:border-[rgba(239,236,228,0.4)]`, focus)}
                        >
                            View live <ArrowUpRight className="size-4" aria-hidden />
                        </Link>
                        <Link
                            href={editHref}
                            className={cn(pill, "bg-[#FF3D17] text-[#0D0D0B] hover:bg-[#C92A0C]", focus)}
                        >
                            <Pencil className="size-4" aria-hidden /> Edit
                        </Link>
                    </div>
                </div>
            </header>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
                <Stat label="Price" value={usd.format(tour.price)} hint="Per person" icon={DollarSign} />
                <Stat label="Duration" value={tour.duration || "—"} hint="Tour length" icon={Clock3} />
                <Stat label="Itinerary" value={days.length} hint={days.length === 1 ? "Programmed day" : "Programmed days"} icon={CalendarDays} />
                <Stat label="Views" value={(tour.views ?? 0).toLocaleString("en-KE")} hint="Public page views" icon={Eye} />
            </div>

            <div className="grid gap-10 xl:grid-cols-[minmax(0,1fr)_340px]">
                {/* Main column */}
                <div className="min-w-0 space-y-10">
                    <Section title="Overview">
                        {tour.summary || tour.overview ? (
                            <div className="space-y-6">
                                {tour.summary && (
                                    <div className="space-y-2">
                                        <p className={caption}>Card summary</p>
                                        <p className={`${fSerif} text-[26px] leading-[1.15] tracking-[-0.01em]`}>{tour.summary}</p>
                                    </div>
                                )}
                                {tour.overview && (
                                    <div className={cn("space-y-2", tour.summary && `border-t ${hairline} pt-6`)}>
                                        <p className={caption}>Full overview</p>
                                        <p className={`${fSans} whitespace-pre-line text-[15px] leading-relaxed text-[rgba(239,236,228,0.72)]`}>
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
                            <Checklist items={tour.highlights} icon={Check} tone="text-[#FF3D17]" />
                        ) : (
                            <Empty href={editHref}>No highlights yet.</Empty>
                        )}
                    </Section>

                    <Section title="What's included">
                        <div className="grid gap-8 md:grid-cols-2">
                            <div className="space-y-4">
                                <h3 className={`${fSerif} text-[26px] leading-[1.1] tracking-[-0.01em]`}>Included</h3>
                                {tour.inclusions?.length ? (
                                    <Checklist items={tour.inclusions} icon={Check} tone="text-[#FF3D17]" />
                                ) : (
                                    <Empty href={editHref}>Nothing listed.</Empty>
                                )}
                            </div>
                            <div className="space-y-4">
                                <h3 className={`${fSerif} text-[26px] leading-[1.1] tracking-[-0.01em]`}>Not included</h3>
                                {tour.exclusions?.length ? (
                                    <Checklist items={tour.exclusions} icon={X} tone="text-[rgba(239,236,228,0.4)]" />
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
                                            "group relative overflow-hidden rounded-[4px] bg-[rgba(239,236,228,0.06)]",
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
                                        <span className={`${fMono} absolute bottom-3 left-3 rounded-[40px] bg-[#0D0D0B]/60 px-2.5 py-1 text-[11px] font-medium tracking-[0.04em] backdrop-blur`}>
                                            {String(i + 1).padStart(2, "0")}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <Empty href={editHref}>No photos yet.</Empty>
                        )}
                    </Section>
                </div>

                {/* Sidebar */}
                <aside className="min-w-0 space-y-10">
                    <section className="space-y-3">
                        <h2 className={cn(caption, "px-1")}>(Details)</h2>
                        <dl className={cn(card, `divide-y divide-[rgba(239,236,228,0.16)] overflow-hidden`)}>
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
                            <ol>
                                {route.map((location, i) => (
                                    <li
                                        key={location}
                                        className={`flex items-baseline gap-4 border-t ${hairline} py-3 first:border-t-0 first:pt-0 last:pb-0`}
                                    >
                                        <span className={`${fDisplay} text-[28px] font-black leading-none tabular-nums text-[#FF3D17]`}>
                                            {String(i + 1).padStart(2, "0")}
                                        </span>
                                        <span className={`${fSans} text-[15px]`}>{location}</span>
                                    </li>
                                ))}
                            </ol>
                        ) : (
                            <Empty href={editHref}>No locations in the itinerary.</Empty>
                        )}
                    </Section>

                    <Section title="Accommodation">
                        {accommodation.length > 0 ? (
                            <Checklist items={accommodation} icon={BedDouble} tone="text-[rgba(239,236,228,0.4)]" />
                        ) : (
                            <Empty href={editHref}>Not specified.</Empty>
                        )}
                    </Section>

                    <Section title="Tags">
                        {tour.tags?.length ? (
                            <div className="flex flex-wrap gap-2">
                                {tour.tags.map((tag: string) => (
                                    <span key={tag} className={`${caption} rounded-[40px] border ${hairline} px-3 py-1.5`}>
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

            <Section title="Danger zone" danger>
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="space-y-1">
                        <h3 className={`${fSerif} text-[26px] leading-[1.1] tracking-[-0.01em] text-[#FF3D17]`}>
                            Irreversible itinerary action
                        </h3>
                        <p className={`${fSans} text-sm ${muted}`}>Deleting this tour removes it from the public site.</p>
                    </div>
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