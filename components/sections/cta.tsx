import Link from "next/link";
import { listTours } from "@/lib/tours";
import TourRoulette from "@/components/ui/tour-roulette";
import { display, serif, sans, mono } from "@/lib/fonts";

const Cta = async () => {
    const { tours: allTours } = await listTours({
        limit: 100,
    });

    const tours = allTours.map(({ slug, name, price, duration }) => ({
        slug,
        name,
        price,
        duration,
    }));

    return (
        <section
            className={`${display.variable} ${serif.variable} ${sans.variable} ${mono.variable} relative overflow-hidden bg-[#ff3d17] text-[#0d0d0b]`}
        >
            {/* faint vertical grid lines */}
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(to_right,transparent_0,transparent_71px,rgba(13,13,11,0.12)_71px,rgba(13,13,11,0.12)_72px)]"
            />

            <div className="relative mx-auto flex container flex-col gap-7 px-2 pb-14 pt-12 min-[810px]:px-8 min-[810px]:pb-16 min-[810px]:pt-14 min-[1440px]:gap-9 min-[1440px]:px-10 min-[1440px]:pb-20 min-[1440px]:pt-[70px]">
                {/* Label */}
                <p className="font-[family-name:var(--font-mono)] text-xs font-medium uppercase leading-[1.4] tracking-[0.04em]">
                    (08) — Not sure where to go?
                </p>

                {/* Headline */}
                <h2 className="flex flex-col">
                    <span className="font-[family-name:var(--font-display)] text-[84px] font-black uppercase leading-[0.88] tracking-[-0.01em] min-[810px]:text-[150px] min-[810px]:leading-[0.86] min-[1440px]:text-[220px] min-[1440px]:leading-[0.84]">
                        Can’t decide?
                    </span>
                    <span className="font-[family-name:var(--font-serif)] text-[60px] font-normal italic leading-[0.95] tracking-[-0.02em] min-[810px]:text-[130px] min-[810px]:leading-[0.9] min-[1440px]:text-[190px]">
                        let Africa choose.
                    </span>
                </h2>

                {/* Actions */}
                <div className="flex flex-col gap-6 min-[810px]:flex-row min-[810px]:items-center min-[810px]:justify-between">
                    <div className="flex flex-wrap items-center gap-x-7 gap-y-5">
                        {tours.length > 1 && (
                            <div className="[&_button]:h-[53px] [&_button]:rounded-full [&_button]:bg-[#0d0d0b] [&_button]:px-6 [&_button]:font-[family-name:var(--font-sans)] [&_button]:font-medium [&_button]:text-[#efece4]">
                                <TourRoulette tours={tours} />
                            </div>
                        )}

                        <Link
                            href="/tours"
                            className="border-b-2 border-[#0d0d0b] pb-1 font-[family-name:var(--font-sans)] text-base font-medium leading-[1.3] tracking-[-0.01em]"
                        >
                            Browse all tours
                        </Link>
                    </div>

                    {tours.length > 1 && (
                        <p className="font-[family-name:var(--font-mono)] text-xs font-medium uppercase leading-[1.4] tracking-[0.04em]">
                            {tours.length} tours in the draw
                        </p>
                    )}
                </div>
            </div>
        </section>
    );
};

export default Cta;