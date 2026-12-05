import React, { Suspense } from "react";
import { listTours, listTags } from "@/lib/tours";
import PageHero from "@/components/pages-hero";
import {TourCard} from "@/components/ui/tour-card";
import {PaginationControls, SortByTags} from "@/components/ui/sort-by-tags";
import {SortSelect} from "@/components/ui/sort-select";
import LineTextReveal from "@/components/line-text-reveal";
import FaqSection from "@/components/sections/faq-section";

type Props = {
    searchParams: Promise<{ type?: string; sort?: string; tags?: string,page?:number }>;
};

async function Filters() {
    const tags = await listTags();
    return <SortByTags tags={tags} />;
}

async function Results({ searchParams }: Props) {
    const {
        type,
        sort,
        tags,
        page: pageParam,
    } = await searchParams;

    const page = Math.max(1, Number(pageParam) || 1);

    const {
        tours,
        total,
        totalPages,
        currentPage,
    } = await listTours({
        type,
        sort,
        tags: tags?.split(",").filter(Boolean),
        page,
        limit: 8,
    });

    if (!tours.length) {
        return (
            <p className="py-12 text-muted-foreground">
                No tours match those filters.
            </p>
        );
    }

    return (
        <>
            <div className="grid gap-y-11 min-[810px]:grid-cols-4 min-[810px]:gap-x-5 min-[810px]:gap-y-14 min-[1440px]:gap-x-6 min-[1440px]:gap-y-[72px]">
                {tours.map((t) => (
                    <TourCard key={t.$id} tour={t} />
                ))}
            </div>

            <p className="text-center mt-5 font-semibold text-sm text-muted-foreground">
                Showing {tours.length} of {total} tours
            </p>

            <PaginationControls currentPage={currentPage} totalPages={totalPages}/>
        </>
    );
}

const Page = ({ searchParams }: Props) => {



    return (
        <div>
            <div className="relative">
                <PageHero
                    title="Explore Tours"
                    image="https://images.unsplash.com/photo-1658823201653-75f1ff511d02?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
                    statement="Safaris, beaches, mountains and cultural journeys across East Africa."
                    meta={["© 2026", "14 Tours available", "East Africa"]}
                    items={[
                        { title: "Local guides", text: "Journeys led by people who grew up on the land you're exploring." },
                        { title: "Built around you", text: "Your pace, your style, your budget, with no cookie-cutter tours." },
                        { title: "Small groups", text: "More time with the wildlife and the culture, less time in a queue." },
                    ]}
                />

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black via-transparent  " />

            </div>


            <div className="container mx-auto px-2 py-20">
                <Suspense>
                    <div className="flex flex-col gap-4 pb-10 scroll-fade-b">
                       <LineTextReveal text={'Small-group tours and tailor-made trips'} className={'text-4xl font-bold max-w-sm'}/>

                        <div className="flex items-center justify-between">
                            <Suspense>
                                <Filters />
                            </Suspense>
                            <Suspense>
                                <SortSelect />
                            </Suspense>

                        </div>

                    </div>

                </Suspense>
                <Suspense fallback={<p>Loading tours…</p>}>
                    <Results searchParams={searchParams} />
                </Suspense>

            </div>

            <FaqSection/>

        </div>
    )
}
export default Page
