import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check, X } from "lucide-react";
import { getTour, listTours } from "@/lib/tours";
import { imageUrl } from "@/lib/images";
import ScrollWordReveal from "@/components/ui/scroll-reveal";
import TourHero, { HeroButton } from "@/components/sections/tour-detail-hero";
import TourFacts, { Effort } from "@/components/tour-facts";
import DayByDay, { type Day } from "@/components/day-by-day";
import StickyBookingBar from "@/components/sticky-booking-bar";
import RelatedJourneys from "@/components/sections/related-journeys";
import { parseStoredTiers, TIER_KEYS } from "@/lib/tour-schema";

type Props = { params: Promise<{ slug: string }> };
const fDisplay = "font-[family-name:var(--font-display)]";
const fSerif = "font-[family-name:var(--font-serif)]";
const fSans = "font-[family-name:var(--font-sans)]";
const fMono = "font-[family-name:var(--font-mono)]";

const TIER_LABEL = { budget: "Budget", luxury: "Luxury" } as const;

const hairline = "border-[rgba(13,13,11,0.16)]";
const caption = `${fMono} text-xs font-medium uppercase tracking-[0.04em] text-[rgba(13,13,11,0.6)]`;
const h3 = `${fSerif} text-[30px] leading-[1.05] tracking-[-0.01em]`;
const body = `${fSans} text-[15px] leading-normal text-[rgba(13,13,11,0.72)]`;

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

// Only add points your real booking terms support, e.g. "Deposit holds your place".
const ASSURANCES: string[] = [];

export async function generateStaticParams() {
    const { tours } = await listTours({
        limit: 100,
    });

    return tours.map((t) => ({
        slug: t.slug,
    }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const tour = await getTour(slug);
    if (!tour) return {};
    return {
        title: tour.name,
        description: tour.summary,
        openGraph: { title: tour.name, description: tour.summary, images: [imageUrl(tour.cover_image)] },
    };
}

function Section({ label, id, children }: { label: string; id?: string; children: ReactNode }) {
    return (
        <section id={id} className="container mx-auto scroll-mt-8 px-5 md:px-10 lg:px-20">
            <div className={`grid gap-8 border-t ${hairline} py-[65px] md:py-[90px] lg:grid-cols-[1fr_3fr] lg:gap-12`}>
                <h2 className="flex items-baseline gap-3 self-start lg:sticky lg:top-24">
                    <span
                        aria-hidden="true"
                        className={`${fDisplay} text-[44px] font-black leading-none text-[#FF3D17] [counter-increment:section] before:content-[counter(section,decimal-leading-zero)]`}
                    />
                    <span className={caption}>({label})</span>
                </h2>
                <div>{children}</div>
            </div>
        </section>
    );
}


function Rows({ items, icon }: { items: string[]; icon: "yes" | "no" }) {
    const Icon = icon === "yes" ? Check : X;
    return (
        <ul>
            {items.map((t) => (
                <li key={t} className={`${body} flex gap-3 border-b ${hairline} py-3.5 first:border-t`}>
                    <Icon size={16} className={`mt-1 shrink-0 ${icon === "yes" ? "text-[#FF3D17]" : "text-[rgba(13,13,11,0.4)]"}`} />
                    {t}
                </li>
            ))}
        </ul>
    );
}

// collage sizes for the photo section (desktop 12-col grid)
const COLLAGE = [
    "col-span-2 aspect-[4/3] md:col-span-7",
    "aspect-[4/5] md:col-span-5 md:aspect-auto",
    "aspect-square md:col-span-4 md:aspect-[4/3]",
    "aspect-square md:col-span-4 md:aspect-[4/3]",
    "col-span-2 aspect-[16/9] md:col-span-4 md:aspect-[4/3]",
];

async function TourContent({ params }: Props) {
    const { slug } = await params;
    const tour = await getTour(slug);
    if (!tour) notFound();

    const days = tour.days as Day[];
    const route = [...new Set(days.map((d) => d.location).filter(Boolean))] as string[];
    const accommodation = [tour.accommodation ?? tour.accomodation ?? []].flat() as string[];
    const price = usd.format(tour.price);
    const enquire = `/enquire?tour=${tour.slug}`;
    const typeLabel = tour.type ? tour.type[0].toUpperCase() + tour.type.slice(1) : "";

    const cards = Array.from(new Set([tour.cover_image, ...(tour.gallery ?? [])]))
        .slice(0, 5)
        .map((g) => imageUrl(g as string, 600));
    const photos: string[] = (tour.gallery ?? []).filter((g: string) => g !== tour.cover_image).slice(0, 5);

    const stored = parseStoredTiers(tour.transport_tiers);
    const tierList = TIER_KEYS.filter((k) => stored[k]).map((k) => ({
        key: k,
        label: TIER_LABEL[k],
        vehicle: stored[k]!.vehicle,
        price: stored[k]!.price,
    }));
    const lowest = tierList.length ? Math.min(...tierList.map((t) => t.price)) : null;

    return (
        <main className="bg-[#EFECE4] text-[#0D0D0B] [counter-reset:section]">
            {/* hero stays dark */}
            <TourHero
                title={tour.name}
                image={imageUrl(tour.cover_image, 2000)}
                summary={tour.summary}
                breadcrumb={[{ label: "Home", href: "/" }, { label: "Tours", href: "/tours" }, { label: typeLabel }]}
                // @ts-ignore
                chips={[typeLabel, tour.duration, route.slice(0, 2).join(" · ")]}
                gallery={cards}
            >
                <HeroButton href={enquire} variant="accent">
                    Enquire <ArrowUpRight size={16} className="ml-1" />
                </HeroButton>
                <HeroButton href="#itinerary" variant="light">
                    See itinerary
                </HeroButton>
                {tierList.length > 1 && (
                    <HeroButton href="#pricing" variant="light">
                        Pricing
                    </HeroButton>
                )}
            </TourHero>

            <TourFacts
                items={[
                    { label: "Length", value: tour.duration },
                    { label: "Route", value: route.join(" → ") },
                    { label: "Best season", value: tour.best_season?.join(", ") },
                    { label: "Group", value: tour.group_size ? `Max ${tour.group_size} guests` : undefined }, // optional column
                    { label: "Effort", node: tour.intensity ? <Effort level={tour.intensity} /> : undefined }, // optional column
                    { label: "From, per person", value: price, strong: true },
                ]}
            />

            <Section label="Overview">
                <ScrollWordReveal
                    text={tour.overview}
                    className={`${fSerif} max-w-4xl text-[32px] leading-[1.08] tracking-[-0.01em] md:text-[56px]`}
                />
            </Section>

            {/* highlights: an editorial numbered index instead of boxes */}
            {tour.highlights?.length > 0 && (
                <Section label="Highlights">
                    <ol className="grid gap-x-12 sm:grid-cols-2">
                        {tour.highlights.map((h: string, n: number) => (
                            <li
                                key={h}
                                className={`group flex items-baseline gap-4 border-t ${hairline} py-5 transition-[padding] duration-300 hover:pl-3`}
                            >
                                <span className={`${fDisplay} text-[32px] font-black leading-none text-[rgba(13,13,11,0.25)] transition-colors group-hover:text-[#FF3D17]`}>
                                    {String(n + 1).padStart(2, "0")}
                                </span>
                                <span className={`${fSans} text-lg leading-snug`}>{h}</span>
                            </li>
                        ))}
                    </ol>
                </Section>
            )}

            {/* great_for / not_for: one solid card, one outlined */}
            {(tour.great_for?.length > 0 || tour.not_for?.length > 0) && (
                <Section label="Is it for you?">
                    <div className="grid gap-4 sm:grid-cols-2">
                        {tour.great_for?.length > 0 && (
                            <div className="space-y-6 rounded-[4px] bg-[#0D0D0B] p-8 text-[#EFECE4]">
                                <h3 className={h3}>You&apos;ll love it if…</h3>
                                <ul className="space-y-3">
                                    {tour.great_for.map((g: string) => (
                                        <li key={g} className={`${fSans} flex gap-3 text-[15px] leading-normal text-[rgba(239,236,228,0.8)]`}>
                                            <Check size={16} className="mt-1 shrink-0 text-[#FF3D17]" />
                                            {g}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                        {tour.not_for?.length > 0 && (
                            <div className={`space-y-6 rounded-[4px] border ${hairline} p-8`}>
                                <h3 className={h3}>Probably not if…</h3>
                                <ul className="space-y-3">
                                    {tour.not_for.map((g: string) => (
                                        <li key={g} className={`${body} flex gap-3`}>
                                            <X size={16} className="mt-1 shrink-0 text-[rgba(13,13,11,0.4)]" />
                                            {g}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                </Section>
            )}

            {days.length > 0 && (
                <Section label="Day by day" id="itinerary">
                    <DayByDay days={days} />
                </Section>
            )}

            {/* photos: asymmetric collage with mono index tags */}
            {photos.length > 0 && (
                <Section label={`${photos.length} ${photos.length === 1 ? "Photo" : "Photos"}`}>
                    <div className="grid grid-cols-2 gap-3 md:grid-cols-12">
                        {photos.map((g, i) => (
                            <div key={g} className={`group relative overflow-hidden rounded-[4px] ${COLLAGE[i % COLLAGE.length]}`}>
                                <Image
                                    src={imageUrl(g, 1200)}
                                    alt=""
                                    fill
                                    sizes={i < 2 ? "(min-width: 768px) 55vw, 100vw" : "(min-width: 768px) 30vw, 50vw"}
                                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                />
                                <span className={`${fMono} absolute bottom-3 left-3 rounded-[40px] bg-[#0D0D0B]/60 px-2.5 py-1 text-[11px] font-medium tracking-[0.04em] text-[#EFECE4] backdrop-blur`}>
                                    {String(i + 1).padStart(2, "0")}
                                </span>
                            </div>
                        ))}
                    </div>
                </Section>
            )}

            {tierList.length > 0 && (
                <Section label="Pricing" id="pricing">
                    <div className="space-y-6">
                        <p className={`${body} max-w-xl`}>
                            Prices are per person for the whole tour. The options differ by vehicle only.
                        </p>

                        <ul>
                            {tierList.map((t, i) => (
                                <li
                                    key={t.key}
                                    className={`grid items-center gap-x-8 gap-y-4 border-t ${hairline} py-6 last:border-b sm:grid-cols-[1fr_auto_auto]`}
                                >
                                    <div className="space-y-2">
                                        <p className={caption}>
                                            ({String(i + 1).padStart(2, "0")}) {t.label}
                                            {tierList.length > 1 && t.price === lowest && " · From"}
                                        </p>
                                        <p className={`${fSerif} text-[32px] leading-[1.08] tracking-[-0.01em]`}>
                                            {t.vehicle}
                                        </p>
                                    </div>

                                    <p className={`${fDisplay} text-[56px] font-black leading-[0.85] tabular-nums`}>
                                        {usd.format(t.price)}
                                        <span className={`${fMono} ml-2 align-top text-xs font-medium tracking-[0.04em] text-[#FF3D17]`}>
                                PP
                            </span>
                                    </p>

                                    <Link
                                        href={`${enquire}&tier=${t.key}`}
                                        className={`${fSans} inline-flex h-11 w-fit items-center gap-1 rounded-full border border-[rgba(13,13,11,0.25)] px-5 text-sm font-medium transition hover:bg-[#0D0D0B] hover:text-[#EFECE4] active:scale-95`}
                                    >
                                        Enquire <ArrowUpRight size={16} />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </Section>
            )}

            <Section label="What's included">
                <div className="grid gap-10 sm:grid-cols-2 sm:gap-12">
                    {tour.inclusions?.length > 0 && (
                        <div className="space-y-5">
                            <h3 className={h3}>Included</h3>
                            <Rows items={tour.inclusions} icon="yes" />
                        </div>
                    )}
                    {tour.exclusions?.length > 0 && (
                        <div className="space-y-5">
                            <h3 className={h3}>Not included</h3>
                            <Rows items={tour.exclusions} icon="no" />
                        </div>
                    )}
                </div>
            </Section>

            {((tour.transport && tierList.length === 0) || accommodation.length > 0) && (
                <Section label="Good to know">
                    <dl className="grid gap-10 sm:grid-cols-2 sm:gap-12">
                        {tour.transport && tierList.length === 0 && (
                            <div className="space-y-3">
                                <dt className={caption}>Getting around</dt>
                                <dd className={`${fSerif} text-[32px] leading-[1.08] tracking-[-0.01em]`}>{tour.transport}</dd>
                            </div>
                        )}
                        {accommodation.length > 0 && (
                            <div className="space-y-3">
                                <dt className={caption}>Where you&apos;ll stay</dt>
                                <dd className={`${fSerif} text-[32px] leading-[1.08] tracking-[-0.01em]`}>{accommodation.join(" · ")}</dd>
                            </div>
                        )}
                    </dl>
                </Section>
            )}

            {/* booking block: the one dark moment on the light page */}
            <section className="container mx-auto px-5 pb-[65px] md:px-10 md:pb-[90px] lg:px-20">
                <div className="grid gap-10 rounded-[4px] bg-[#0D0D0B] p-8 text-[#EFECE4] md:grid-cols-[1fr_auto] md:items-end md:p-14">
                    <div className="space-y-5">
                        <p className={`${fMono} text-xs font-medium uppercase tracking-[0.04em] text-[rgba(239,236,228,0.6)]`}>(From)</p>
                        <p className={`${fDisplay} text-[clamp(80px,14vw,220px)] font-black uppercase leading-[0.82] tracking-[-0.01em]`}>
                            {price}
                            <span className={`${fMono} ml-3 align-top text-xs font-medium tracking-[0.04em] text-[#FF3D17]`}>PP</span>
                        </p>
                        <p className={`${fSans} max-w-md text-[15px] leading-normal text-[rgba(239,236,228,0.72)]`}>
                            Tell us your dates and group size and we&apos;ll put together a quote for this journey.
                        </p>
                        {ASSURANCES.length > 0 && (
                            <ul className="space-y-2">
                                {ASSURANCES.map((a) => (
                                    <li key={a} className={`${fSans} flex gap-3 text-[15px] text-[rgba(239,236,228,0.8)]`}>
                                        <Check size={16} className="mt-1 shrink-0 text-[#FF3D17]" />
                                        {a}
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                    <Link
                        href={enquire}
                        aria-label="Enquire about this tour"
                        className="group flex h-36 w-36 shrink-0 flex-col items-center justify-center gap-1 rounded-full bg-[#FF3D17] text-[#0D0D0B] transition duration-300 hover:scale-105 hover:bg-[#C92A0C] active:scale-95 md:h-44 md:w-44"
                    >
                        <span className={`${fMono} text-xs font-medium uppercase tracking-[0.04em]`}>Enquire</span>
                        <ArrowUpRight size={32} className="transition-transform duration-300 group-hover:rotate-45" />
                    </Link>
                </div>
            </section>

            <RelatedJourneys slug={tour.slug} />
            <StickyBookingBar name={tour.name} price={price} href={enquire} />
        </main>
    );
}

export default function TourPage({ params }: Props) {
    return (
        <Suspense fallback={<div className="min-h-screen bg-[#0D0D0B]" />}>
            <TourContent params={params} />
        </Suspense>
    );
}