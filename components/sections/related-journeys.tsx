import Link from "next/link";;
import { getRelatedTours } from "@/lib/tours";
import {TourCard} from "@/components/ui/tour-card";

export default async function RelatedJourneys({ slug }: { slug: string }) {
    const tours = await getRelatedTours(slug);
    if (!tours.length) return null;

    return (
        <section className="py-26">
            <div className="container mx-auto space-y-6 px-2">
                <div className="flex items-center justify-between">
          <span className="text-[15px] font-bold uppercase text-muted-foreground">
            [ Related Journeys ]
          </span>
                    <Link
                        href="/tours"
                        className="text-[15px] font-bold uppercase text-muted-foreground hover:text-foreground"
                    >
                        [ View All Journeys ]
                    </Link>
                </div>

                <div className="border-t border-border/80" />

                <div className="grid gap-7 md:grid-cols-4">
                    {tours.map((tour) => (
                        <TourCard key={tour.$id} tour={tour} />
                    ))}
                </div>
            </div>
        </section>
    );
}