import Link from "next/link";
import ScrollWordReveal from "@/components/ui/scroll-reveal";
import { listTours } from "@/lib/tours";
import {TourCard} from "@/components/ui/tour-card";

export default async function DestinationsSection({ limit = 4 }: { limit?: number }) {
    const tours = (await listTours({ sort: "popular" })).slice(0, limit);
    if (!tours.length) return null;

    return (
        <section className="py-20 border-y border-border/80">
            <div className="container mx-auto space-y-20 px-2">
                <div className="flex flex-col justify-between gap-5">
          <span className="text-[15px] font-bold uppercase text-muted-foreground">
            [ Popular Destinations ]
          </span>
                    <ScrollWordReveal
                        text="Hand-built itineraries across East Africa, from first-light game drives to summit sunrises."
                        className="text-3xl font-bold uppercase max-w-[36ch]"
                    />
                </div>


                <div className="grid gap-7 md:grid-cols-3 lg:grid-cols-4">
                    {tours.map((tour) => (
                        <TourCard key={tour.$id} tour={tour} />
                    ))}
                </div>

                <div className="flex justify-end">
                    <Link href="/tours" className="text-[15px] font-bold uppercase text-muted-foreground">
                        [ View All Destinations ]
                    </Link>
                </div>
            </div>
        </section>
    );
}