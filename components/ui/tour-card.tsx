import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock, MapPin, Pencil, Users } from "lucide-react";
import { imageUrl } from "@/lib/images";
import type { Tour } from "@/lib/sort";

/* Louver theme (dark list). Fonts from lib/fonts.ts variables.
   BG must match the colour of the section the cards sit on, because the notch
   and its inverse corners are painted in that colour. Dark list: #0D0D0B.
   If the list is on chalk paper, set BG to "#EFECE4" and flip the text colours. */
const BG = "#ffffff";
const R = 32; // image corner radius
const N = 80; // notch size

const fDisplay = "font-[family-name:var(--font-display)]";
const fSerif = "font-[family-name:var(--font-serif)]";
const fSans = "font-[family-name:var(--font-sans)]";
const fMono = "font-[family-name:var(--font-mono)]";

const hairline = "border-gray-200";
const mono = `${fMono} text-[11px] font-medium uppercase tracking-[0.04em]`;

const fillet = {
    width: R,
    height: R,
    background: `radial-gradient(circle at 0 0, transparent ${R}px, ${BG} ${R}px)`,
};

const usd = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
});

/** Optional fields the card shows when your list query returns them. */
type TourExtra = {
    duration?: string;
    type?: string;
    group_size?: number;
    days?: { location?: string }[];
};

function extras(tour: Tour) {
    const x = tour as unknown as TourExtra;
    const route = [...new Set((x.days ?? []).map((d) => d.location).filter(Boolean))] as string[];
    const type = x.type ? x.type[0].toUpperCase() + x.type.slice(1) : "";
    return { duration: x.duration, type, groupSize: x.group_size, route };
}

const badge = `${mono} rounded-[40px] bg-[#0D0D0B]/55 px-3 py-1.5 text-[#EFECE4] backdrop-blur`;

/** Image with badges, location strip and the notched arrow button */
function Media({ tour, alt, leftSlot }: { tour: Tour; alt: string; leftSlot?: ReactNode }) {
    const { duration, type, route } = extras(tour);
    return (
        <div className="relative overflow-hidden" style={{ borderRadius: R }}>
            <Image
                src={imageUrl(tour.cover_image)}
                alt={alt}
                width={700}
                height={900}
                sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 100vw"
                className="aspect-[4/5] w-full object-cover transition duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />

            {/* legibility for the location strip */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#0D0D0B]/70 to-transparent" />

            {/* top row: left slot (type, or admin edit) and duration */}
            <div className="pointer-events-none absolute inset-x-4 top-4 flex items-start justify-between gap-2">
                {leftSlot ?? (type ? <span className={badge}>{type}</span> : <span />)}
                {duration && (
                    <span className={`${badge} flex items-center gap-1.5`}>
                        <Clock size={12} aria-hidden /> {duration}
                    </span>
                )}
            </div>

            {/* where the trip goes */}
            {route.length > 0 && (
                <div
                    className="pointer-events-none absolute bottom-5 left-5 flex items-center gap-1.5 text-gray-700"
                    style={{ maxWidth: `calc(100% - ${N + 28}px)` }}
                >
                    <MapPin size={14} className="shrink-0 text-[#FF3D17]" aria-hidden />
                    <span className={`${mono} truncate`}>{route.slice(0, 2).join(" · ")}</span>
                </div>
            )}

            {/* notch: painted in the section colour, decorative */}
            <div
                className="pointer-events-none absolute bottom-0 right-0 flex items-center justify-center"
                style={{ width: N, height: N, background: BG, borderTopLeftRadius: R }}
            >
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#FF3D17] text-[#0D0D0B] transition duration-300 group-hover:scale-105 group-hover:bg-[#C92A0C] motion-reduce:transition-none">
                    <ArrowUpRight size={22} aria-hidden className="transition-transform duration-300 group-hover:rotate-45" />
                </span>
            </div>

            {/* inverse corners */}
            <div className="pointer-events-none absolute right-0" style={{ ...fillet, bottom: N }} />
            <div className="pointer-events-none absolute bottom-0" style={{ ...fillet, right: N }} />
        </div>
    );
}

/** Title, summary, tags and the price strip */
function Body({ tour, title }: { tour: Tour; title: ReactNode }) {
    const { groupSize } = extras(tour);
    return (
        <div className="space-y-3 px-1 text-gray-700">
            <h3 className={`${fSerif} truncate text-[28px] leading-[1.05] tracking-[-0.01em]`}>{title}</h3>
            <p className={`${fSans} line-clamp-2 text-[15px] leading-normal text-gray-800`}>{tour.summary}</p>

            {tour.tags?.length > 0 && (
                <div className="flex flex-wrap items-center gap-2">
                    {tour.tags.slice(0, 3).map((tag: string) => (
                        <span
                            key={tag}
                            className={`${mono} rounded-[40px] border ${hairline} px-3 py-1 text-gray-600`}
                        >
                            {tag}
                        </span>
                    ))}
                </div>
            )}

            <div className={`flex items-end justify-between gap-4 border-t ${hairline} pt-4`}>
                <span className={`${mono} flex items-center gap-1.5 text-[rgba(239,236,228,0.6)]`}>
                    {groupSize ? (
                        <>
                            <Users size={13} aria-hidden /> Max {groupSize} guests
                        </>
                    ) : null}
                </span>
                <span className="flex items-baseline gap-2">
                    <span className={`${mono} text-gray-600`}>From</span>
                    <span className={`${fDisplay} text-[40px] font-black leading-[0.85] tracking-[-0.01em]`}>
                        {usd.format(tour.price)}
                    </span>
                    <span className={`${mono} text-[#FF3D17]`}>pp</span>
                </span>
            </div>
        </div>
    );
}

export function TourCard({ tour }: { tour: Tour }) {
    return (
        <Link
            href={`/tours/${tour.slug}`}
            className="group block space-y-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF3D17]"
        >
            <Media tour={tour} alt={tour.name} />
            <Body tour={tour} title={tour.name} />
        </Link>
    );
}

export function AdminTourCard({ tour }: { tour: Tour }) {
    const detailHref = `/admin/tours/${tour.slug}`;
    const editHref = `/admin/tours/${tour.slug}/edit`;

    return (
        <div className="group relative space-y-4">
            <Media
                tour={tour}
                alt=""
                leftSlot={
                    /* Edit: its own link, sits above the stretched detail link */
                    <Link
                        href={editHref}
                        aria-label={`Edit ${tour.name}`}
                        className={`${fSans} pointer-events-auto relative z-20 flex h-10 items-center gap-1.5 rounded-[40px] bg-[#EFECE4] px-4 text-sm font-medium text-[#0D0D0B] transition hover:bg-white active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF3D17] motion-reduce:transition-none motion-reduce:active:scale-100`}
                    >
                        <Pencil className="size-4" aria-hidden /> Edit
                    </Link>
                }
            />
            <Body
                tour={tour}
                title={
                    /* after:* stretches this link over the whole card */
                    <Link
                        href={detailHref}
                        className="rounded-[4px] after:absolute after:inset-0 after:z-10 after:rounded-[32px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF3D17]"
                    >
                        {tour.name}
                    </Link>
                }
            />
        </div>
    );
}