import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { getTour, listTours } from "@/lib/tours";
import { imageUrl } from "@/lib/images";
import PageHero from "@/components/pages-hero";
import EnquiryForm from "@/components/enquiry-form";

export const metadata: Metadata = {
    title: "Enquire",
    robots: { index: false, follow: true }, // the ?tour= variants shouldn't compete in search
};

type Props = { searchParams: Promise<{ tour?: string | string[] }> };

const FALLBACK_IMAGE =
    "https://images.unsplash.com/photo-1620896712848-d05411ec91ec?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D";

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

async function EnquireContent({ searchParams }: Props) {
    const { tour } = await searchParams;
    const slug = Array.isArray(tour) ? tour[0] : tour;

    const [selected, all] = await Promise.all([
        slug ? getTour(slug) : null,
        listTours({ sort: "name-asc" }),
    ]);

    return (
        <>
            {/* hero */}
            <div className="relative">
                <PageHero
                    className="h-screen"
                    title="Enquire"
                    image={selected ? imageUrl(selected.cover_image, 2000) : FALLBACK_IMAGE}
                    statement={
                        selected
                            ? `Tell us when you'd like to go and who's coming, and we'll put together a quote for ${selected.name}.`
                            : "Tell us where you'd like to go, when and who's coming, and we'll help plan the journey."
                    }
                    items={[
                        { title: "Local guides", text: "Journeys led by people who grew up on the land you're exploring." },
                        { title: "Built around you", text: "Your pace, your style, your budget, with no cookie-cutter itineraries." },
                        { title: "Small groups", text: "More time with the wildlife and the culture, less time in a queue." },
                    ]}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black via-transparent  " />
            </div>

            <div className="bg-black py-26 text-white">
                <div className="max-w-6xl mx-auto grid gap-12 px-2 lg:grid-cols-[1fr_1.4fr]">
                    <aside className="space-y-8">
                        {selected && (
                            <Link href={`/tours/${selected.slug}`} className="group block overflow-hidden rounded-[32px] bg-white/5">
                                <div className="relative aspect-[4/3] overflow-hidden">
                                    <Image
                                        src={imageUrl(selected.cover_image, 900)}
                                        alt={selected.name}
                                        fill
                                        sizes="(min-width: 1024px) 33vw, 100vw"
                                        className="object-cover transition duration-500 group-hover:scale-105"
                                    />
                                </div>
                                <div className="space-y-2 p-6">
                                    <p className="text-xs uppercase text-white/60">Your selection</p>
                                    <h2 className="text-2xl font-semibold tracking-tight">{selected.name}</h2>
                                    <p className="line-clamp-2 text-sm text-white/70">{selected.summary}</p>
                                    <p className="flex items-center justify-between pt-2 text-sm">
                                        <span className="text-white/70">{selected.duration}</span>
                                        <span className="font-semibold">From {usd.format(selected.price)} pp</span>
                                    </p>
                                </div>
                            </Link>
                        )}

                        {/* edit this copy to match how you actually work */}
                        <div className="space-y-4">
                            <h3 className="text-[15px] font-bold uppercase text-white/60">[ What happens next ]</h3>
                            <ol className="space-y-3 text-sm text-white/80">
                                <li>1. You tell us your dates and group size.</li>
                                <li>2. We reply with a tailored quote and itinerary.</li>
                                <li>3. We adjust it with you until it feels right.</li>
                            </ol>
                        </div>
                    </aside>

                    <EnquiryForm
                        tours={all.map((t) => ({ slug: t.slug, name: t.name }))}
                        defaultTour={selected?.slug}
                    />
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