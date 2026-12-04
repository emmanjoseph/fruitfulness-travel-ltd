import React, {Suspense} from 'react'
import {listTags, listTours} from "@/lib/tours";
import {PaginationControls, SortByTags} from "@/components/ui/sort-by-tags";
import {AdminTourCard} from "@/components/ui/tour-card";
import Link from "next/link";
import {Button} from "@/components/ui/button";
import {Plus} from "lucide-react";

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
            <div className="grid gap-7 md:grid-cols-3 lg:grid-cols-4">
                {tours.map((t) => (
                    <AdminTourCard key={t.$id} tour={t} />
                ))}
            </div>

            <PaginationControls
                currentPage={currentPage}
                totalPages={totalPages}
            />

            <p className="mt-4 text-center text-sm text-muted-foreground">
                Showing {tours.length} of {total} tours
            </p>
        </>
    );
}

const Page = async ({ searchParams }: Props) => {
    const tours = await listTours()
    return (
        <div>
            <div className="py-7 flex items-center justify-between">
                <h1 className="text-xl font-bold text-gray-100">Itineraries</h1>

                <Link href="/admin/tours/new" className="">
                    <Button asChild>
                        <span className={'text-white'}>Add New Itinerary <Plus className="w-4 h-4 ml-2" /></span>
                    </Button>
                </Link>
            </div>
            <Suspense fallback={<p>Loading tours…</p>}>
                <Results searchParams={searchParams} />
            </Suspense>
        </div>
    )
}
export default Page
