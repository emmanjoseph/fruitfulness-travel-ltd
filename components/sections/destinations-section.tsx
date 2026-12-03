import Link from "next/link";
import { listTours } from "@/lib/tours";
import { TourCard } from "@/components/ui/tour-card";
import { display, serif, sans, mono } from "@/lib/fonts";

export default async function DestinationsSection({
                                                      limit = 4,
                                                  }: {
    limit?: number;
}) {
    const { tours } = await listTours({ sort: "popular", limit });

    if (!tours.length) return null;

    const count = String(tours.length).padStart(2, "0");

    return (
        <section
            className={`${display.variable} ${serif.variable} ${sans.variable} ${mono.variable} text-gray-800`}
        >
            <div className="mx-auto flex container flex-col gap-7 px-2 pb-[72px] pt-8 min-[810px]:gap-10 min-[810px]:px-8 min-[810px]:pb-22.5 min-[1440px]:gap-14 min-[1440px]:px-2 min-[1440px]:pb-[120px] min-[1440px]:pt-10">
                {/* Label */}
                <p className="font-[family-name:var(--font-mono)] text-xs font-medium uppercase leading-[1.4] tracking-[0.04em] text-gray-800/60">
                    (02) — Popular destinations
                </p>

                {/* Header: giant word + count, text and button on the right */}
                <div className="flex flex-col gap-6 min-[810px]:flex-row min-[810px]:items-end min-[810px]:justify-between">
                    <div className="flex items-start gap-2.5">
                        <h2 className="font-[family-name:var(--font-display)] text-[84px] font-black uppercase leading-[0.88] tracking-[-0.01em] min-[810px]:text-[150px] min-[810px]:leading-[0.86] min-[1440px]:text-[220px] min-[1440px]:leading-[0.84]">
                            Tours
                        </h2>
                        <span
                            aria-hidden
                            className="font-[family-name:var(--font-serif)] text-[40px] italic leading-none text-[#ff3d17] min-[810px]:text-[56px] min-[1440px]:text-[72px]"
                        >
                            {count}
                        </span>
                    </div>

                    <div className="flex flex-col items-start gap-6 min-[810px]:items-end">
                        <p className="max-w-[36ch] font-[family-name:var(--font-sans)] text-[17px] leading-[1.5] text-gray-800/70 min-[810px]:text-right">
                            Hand-built itineraries across East Africa, from first-light game
                            drives to summit sunrises.
                        </p>

                        <Link
                            href="/tours"
                            className="inline-flex h-[53px] items-center gap-2 rounded-full bg-[#efece4] px-6 font-[family-name:var(--font-sans)] text-base font-medium tracking-[-0.01em] text-[#0d0d0b] transition-colors hover:bg-white"
                        >
                            View all tours <span aria-hidden>↗</span>
                        </Link>
                    </div>
                </div>

                {/* Grid */}
                <div className="grid gap-y-11 min-[810px]:grid-cols-4 min-[810px]:gap-x-5 min-[810px]:gap-y-14 min-[1440px]:gap-x-6 min-[1440px]:gap-y-[72px]">
                    {tours.map((tour) => (
                        <TourCard key={tour.$id} tour={tour} />
                    ))}
                </div>
            </div>
        </section>
    );
}