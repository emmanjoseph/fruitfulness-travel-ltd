import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { imageUrl } from "@/lib/images";
import type { Tour } from "@/lib/sort";

const R = 38; // corner radius
const N = 88; // notch size
const BG = "var(--background)"; // follows your theme instead of a hard-coded colour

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

export function TourCard({ tour }: { tour: Tour }) {
    return (
        <Link href={`/tours/${tour.slug}`} className="group block space-y-3">
            <div className="relative overflow-hidden rounded-[38px]">
                <Image
                    src={imageUrl(tour.cover_image)}
                    alt={tour.name}
                    width={700}
                    height={700}
                    sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 100vw"
                    className="h-[330px] w-full object-cover transition duration-500 group-hover:scale-105"
                />

                {/* notch */}
                <div
                    className="absolute bottom-0 right-0 flex items-center justify-center rounded-tl-[38px] bg-background"
                    style={{ width: N, height: N }}
                >
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-neutral-800 text-white transition group-hover:scale-105">
            <ArrowUpRight size={22} />
          </span>
                </div>

                {/* inverse corners */}
                <div className="absolute right-0" style={{ ...fillet, bottom: N }} />
                <div className="absolute bottom-0" style={{ ...fillet, right: N }} />
            </div>

            <div className="space-y-2 px-1">
                <h3 className="text-lg font-semibold text-neutral-900 truncate">{tour.name}</h3>
                <p className="line-clamp-2 text-sm text-neutral-500">{tour.summary}</p>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                    {tour.tags?.slice(0, 3).map((tag: string) => (
                        <span
                            key={tag}
                            className="rounded-full bg-neutral-800 px-3 py-1 text-[11px] font-medium uppercase text-white"
                        >
              {tag}
            </span>
                    ))}
                </div>

                <span className="ml-auto text-sm font-semibold text-neutral-900">
            From {usd.format(tour.price)}
          </span>
            </div>
        </Link>
    );
}