import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { getTour, listTours } from "@/lib/tours";
import { imageUrl } from "@/lib/images";
import PageHero from "@/components/pages-hero";
import EnquiryForm from "@/components/enquiry-form";
import {display, mono, sans, serif} from "@/lib/fonts";
import { parseStoredTiers, TIER_KEYS } from "@/lib/tour-schema";

const TIER_LABEL = { budget: "Budget", luxury: "Luxury" } as const;

export const metadata: Metadata = {
    title: "Enquire",
    robots: { index: false, follow: true }, // the ?tour= variants shouldn't compete in search
};

type Props = { searchParams: Promise<{ tour?: string | string[]; tier?: string | string[] }> }

const FALLBACK_IMAGE =
    "https://images.unsplash.com/photo-1620896712848-d05411ec91ec?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

async function EnquireContent({ searchParams }: Props) {
    const { tour,tier } = await searchParams;
    const slug = Array.isArray(tour) ? tour[0] : tour;
    const tierParam = Array.isArray(tier) ? tier[0] : tier;

    const [selected, all] = await Promise.all([
        slug ? getTour(slug) : null,
        listTours({ sort: "name-asc" }),
    ]);

    const stored = parseStoredTiers(selected?.transport_tiers);
    const tierList = TIER_KEYS.filter((k) => stored[k]).map((k) => ({
        key: k,
        label: TIER_LABEL[k],
        vehicle: stored[k]!.vehicle,
        price: stored[k]!.price,
    }));

    const activeTier =
        tierList.find((t) => t.key === tierParam) ??
        [...tierList].sort((a, b) => a.price - b.price)[0];


    return (
        <>
            {/* hero */}
            <div className="relative">
                <PageHero
                    className="h-screen"
                    title="Enquire Tour"
                    image={selected ? imageUrl(selected.cover_image, 2000) : FALLBACK_IMAGE}
                    statement={
                        selected
                            ? `Tell us when you'd like to go and who's coming, and we'll put together a quote for ${selected.name}.`
                            : "Tell us where you'd like to go, when and who's coming, and we'll help plan the journey."
                    }
                    items={[
                        { title: "Local guides", text: "Journeys led by people who grew up on the land you're exploring." },
                        { title: "Built around you", text: "Your pace, your style, your budget, with no cookie-cutter tours." },
                        { title: "Small groups", text: "More time with the wildlife and the culture, less time in a queue." },
                    ]}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black via-transparent  " />
            </div>

            <div
                className={`${display.variable} ${serif.variable} ${sans.variable} ${mono.variable} bg-[#0d0d0b] text-[#efece4]`}
            >
                <div className="mx-auto flex container flex-col gap-7 px-5 py-16 min-[810px]:gap-10 min-[810px]:px-8 min-[810px]:py-[90px] min-[1440px]:gap-14 min-[1440px]:px-10 min-[1440px]:py-[120px]">
                    <p className="font-[family-name:var(--font-mono)] text-xs font-medium uppercase leading-[1.4] tracking-[0.04em] text-[#efece4]/60">
                        (01) — Enquire
                    </p>

                    <div className="grid gap-12 min-[810px]:grid-cols-[5fr_7fr] min-[810px]:gap-8 min-[1440px]:gap-24">
                        <aside className="flex flex-col gap-12 min-[810px]:sticky min-[810px]:top-24 min-[810px]:self-start">
                            {selected && (
                                <Link href={`/tours/${selected.slug}`} className="group flex flex-col gap-3.5">
                                    <p className="font-[family-name:var(--font-mono)] text-xs font-medium uppercase leading-[1.4] tracking-[0.04em] text-[#ff3d17]">
                                        Your selection
                                    </p>

                                    <div className="relative aspect-[4/3] overflow-hidden rounded-[4px]">
                                        <Image
                                            src={imageUrl(selected.cover_image, 900)}
                                            alt={selected.name}
                                            fill
                                            sizes="(min-width: 1024px) 33vw, 100vw"
                                            className="object-cover transition duration-500 group-hover:scale-105"
                                        />
                                    </div>

                                    <div className="flex items-baseline justify-between gap-4">
                                        <h2 className="font-[family-name:var(--font-serif)] text-[30px] leading-[1.05] tracking-[-0.01em]">
                                            {selected.name}
                                        </h2>
                                        <span className="shrink-0 font-[family-name:var(--font-mono)] text-xs font-medium uppercase leading-[1.4] tracking-[0.04em] text-[#efece4]/60">
                                {selected.duration}
                            </span>
                                    </div>

                                    <p className="line-clamp-2 max-w-[44ch] font-[family-name:var(--font-sans)] text-[17px] leading-[1.5] text-[#efece4]/70">
                                        {selected.summary}
                                    </p>

                                    <p className="font-[family-name:var(--font-sans)] text-base font-medium tracking-[-0.01em]">
                                        From {usd.format(selected.price)} pp
                                    </p>
                                </Link>
                            )}

                            {/* edit this copy to match how you actually work */}
                            <div className="flex flex-col gap-4">
                                <h3 className="font-[family-name:var(--font-mono)] text-xs font-medium uppercase leading-[1.4] tracking-[0.04em] text-[#efece4]/60">
                                    What happens next
                                </h3>
                                <ol className="border-b border-[#efece4]/15">
                                    {[
                                        "You tell us your dates and group size.",
                                        "We reply with a tailored quote and itinerary.",
                                        "We adjust it with you until it feels right.",
                                    ].map((step, i) => (
                                        <li
                                            key={step}
                                            className="flex items-baseline gap-4 border-t border-[#efece4]/15 py-4"
                                        >
                                <span className="w-6 shrink-0 font-[family-name:var(--font-mono)] text-xs font-medium tracking-[0.04em] text-[#ff3d17]">
                                    {String(i + 1).padStart(2, "0")}
                                </span>
                                            <span className="font-[family-name:var(--font-sans)] text-[17px] leading-[1.4] text-[#efece4]/85">
                                    {step}
                                </span>
                                        </li>
                                    ))}
                                </ol>
                            </div>
                        </aside>

                        <div className="rounded-[4px] bg-[#22211e] p-5 min-[810px]:p-8 min-[1440px]:p-12">
                            <EnquiryForm
                                tours={all.tours.map((t) => ({ slug: t.slug, name: t.name }))}
                                defaultTour={selected?.slug}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default function EnquirePage({ searchParams }: Props) {
    return (
        <main className="bg-black">
            <Suspense fallback={<div className="h-[40rem] bg-black" />}>
                <EnquireContent searchParams={searchParams} />
            </Suspense>
        </main>
    );
}