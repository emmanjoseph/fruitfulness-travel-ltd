import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check, X } from "lucide-react";
import { getTour, listTours } from "@/lib/tours";
import { imageUrl } from "@/lib/images";
import ScrollWordReveal from "@/components/ui/scroll-reveal";
import TourHero from "@/components/sections/tour-detail-hero";
import TourFacts, { Effort } from "@/components/tour-facts";
import DayByDay, { type Day } from "@/components/day-by-day";
import StickyBookingBar from "@/components/sticky-booking-bar";
import RelatedJourneys from "@/components/sections/related-journeys";

type Props = { params: Promise<{ slug: string }> };

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

// Only add points your real booking terms support, e.g. "Deposit holds your place".
const ASSURANCES: string[] = [];

export async function generateStaticParams() {
    const tours = await listTours();
    return tours.map((t) => ({ slug: t.slug }));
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
        <section id={id} className="container mx-auto scroll-mt-8 px-2">
            <div className="grid gap-6 border-t border-border/80 py-12 lg:grid-cols-[1fr_3fr] lg:gap-12">
                <h2 className="text-[15px] font-bold uppercase text-muted-foreground">[ {label} ]</h2>
                <div>{children}</div>
            </div>
        </section>
    );
}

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


    return (
        <main>
            <TourHero
                title={tour.name}
                image={imageUrl(tour.cover_image, 2000)}
                summary={tour.summary}
                breadcrumb={[{ label: "Home", href: "/" }, { label: "Tours", href: "/tours" }, { label: typeLabel }]}
                // @ts-ignore
                chips={[typeLabel, tour.duration, route.slice(0, 2).join(" · ")]}
                gallery={cards}
            >
                <Link
                    href={enquire}
                    className="flex items-center gap-1 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:scale-105 active:scale-95"
                >
                    Enquire <ArrowUpRight size={16} />
                </Link>
                <a
                    href="#itinerary"
                    className="rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/10"
                >
                    See itinerary
                </a>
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
                    className="max-w-4xl text-2xl leading-tight md:text-4xl"
                />
            </Section>

            {tour.highlights?.length > 0 && (
                <Section label="Highlights">
                    <ul className="grid gap-3 sm:grid-cols-2">
                        {tour.highlights.map((h: string) => (
                            <li key={h} className="flex gap-3 rounded-2xl bg-neutral-100 p-4 text-sm">
                                <Check size={18} className="mt-0.5 shrink-0" />
                                {h}
                            </li>
                        ))}
                    </ul>
                </Section>
            )}

            {/* optional columns: great_for / not_for (text arrays) */}
            {(tour.great_for?.length > 0 || tour.not_for?.length > 0) && (
                <Section label="Is it for you?">
                    <div className="grid gap-10 sm:grid-cols-2">
                        {tour.great_for?.length > 0 && (
                            <div className="space-y-4">
                                <h3 className="text-lg font-semibold">You&apos;ll love it if…</h3>
                                <ul className="space-y-2 text-sm text-neutral-600">
                                    {tour.great_for.map((g: string) => (
                                        <li key={g} className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0" />{g}</li>
                                    ))}
                                </ul>
                            </div>
                        )}
                        {tour.not_for?.length > 0 && (
                            <div className="space-y-4">
                                <h3 className="text-lg font-semibold">Probably not if…</h3>
                                <ul className="space-y-2 text-sm text-neutral-600">
                                    {tour.not_for.map((g: string) => (
                                        <li key={g} className="flex gap-2"><X size={16} className="mt-0.5 shrink-0" />{g}</li>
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

            {photos.length > 0 && (
                <Section label={`${photos.length} ${photos.length === 1 ? "Photo" : "Photos"}`}>
                    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                        {photos.map((g, i) => (
                            <div
                                key={g}
                                className={`relative overflow-hidden rounded-2xl ${
                                    i === 0 ? "col-span-2 aspect-[4/3] md:row-span-2 md:aspect-auto md:min-h-[360px]" : "aspect-[4/3]"
                                }`}
                            >
                                <Image
                                    src={imageUrl(g, 1200)}
                                    alt=""
                                    fill
                                    sizes={i === 0 ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
                                    className="object-cover"
                                />
                            </div>
                        ))}
                    </div>
                </Section>
            )}

            <Section label="What's included">
                <div className="grid gap-10 sm:grid-cols-2">
                    {tour.inclusions?.length > 0 && (
                        <div className="space-y-4">
                            <h3 className="text-lg font-semibold">Included</h3>
                            <ul className="space-y-2 text-sm">
                                {tour.inclusions.map((i: string) => (
                                    <li key={i} className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0" />{i}</li>
                                ))}
                            </ul>
                        </div>
                    )}
                    {tour.exclusions?.length > 0 && (
                        <div className="space-y-4">
                            <h3 className="text-lg font-semibold">Not included</h3>
                            <ul className="space-y-2 text-sm text-neutral-600">
                                {tour.exclusions.map((e: string) => (
                                    <li key={e} className="flex gap-2"><X size={16} className="mt-0.5 shrink-0" />{e}</li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>
            </Section>

            {(tour.transport || accommodation.length > 0) && (
                <Section label="Good to know">
                    <dl className="grid gap-8 sm:grid-cols-2">
                        {tour.transport && (
                            <div className="space-y-1">
                                <dt className="text-xs uppercase text-muted-foreground">Getting around</dt>
                                <dd className="text-base font-semibold">{tour.transport}</dd>
                            </div>
                        )}
                        {accommodation.length > 0 && (
                            <div className="space-y-1">
                                <dt className="text-xs uppercase text-muted-foreground">Where you&apos;ll stay</dt>
                                <dd className="text-base font-semibold">{accommodation.join(" · ")}</dd>
                            </div>
                        )}
                    </dl>
                </Section>
            )}

            {/* booking block */}
            <section className="container mx-auto px-2 py-14">
                <div className="grid gap-8 rounded-[32px] bg-neutral-900 p-8 text-white md:grid-cols-[1fr_auto] md:items-end md:p-12">
                    <div className="space-y-4">
                        <p className="text-xs uppercase text-white/60">From</p>
                        <p className="text-5xl font-bold tracking-tighter">
                            {price} <span className="text-base font-normal text-white/60">pp</span>
                        </p>
                        <p className="max-w-md text-sm text-white/70">
                            Tell us your dates and group size and we&apos;ll put together a quote for this journey.
                        </p>
                        {ASSURANCES.length > 0 && (
                            <ul className="space-y-1 text-sm text-white/80">
                                {ASSURANCES.map((a) => (
                                    <li key={a} className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0" />{a}</li>
                                ))}
                            </ul>
                        )}
                    </div>
                    <Link
                        href={enquire}
                        className="flex items-center justify-center gap-1 rounded-full bg-white px-8 py-4 text-sm font-semibold text-black transition hover:scale-105 active:scale-95"
                    >
                        Enquire about this tour <ArrowUpRight size={16} />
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
        <Suspense fallback={<div className="min-h-screen bg-black" />}>
            <TourContent params={params} />
        </Suspense>
    );
}