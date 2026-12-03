// app/(admin)/admin/tours/[slug]/edit/page.tsx
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { getTour } from "@/lib/tours"
import { parseDays, type TourFormValues } from "@/lib/tour-schema"
import TourForm from "@/components/admin/tour-form"
import {Suspense} from "react"; // adjust to wherever the form lives

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params
    const tour = await getTour(slug)
    return { title: tour ? `Edit ${tour.name} | Tour Management` : "Edit tour" }
}

const join = (a?: string[]) => (a ?? []).join("\n")

export default async function EditTourPage({ params }: Props) {
    const { slug } = await params
    const tour = await getTour(slug)
    if (!tour) notFound()

    const defaults: Partial<TourFormValues> = {
        name: tour.name ?? "",
        slug: tour.slug ?? "",
        type: tour.type ?? "",
        price: String(tour.price ?? ""),
        duration: tour.duration ?? "",
        transport: tour.transport ?? "",
        summary: tour.summary ?? "",
        overview: tour.overview ?? "",
        cover_image: tour.cover_image ?? "",
        gallery: join(tour.gallery),
        daily_programs: parseDays(tour.daily_programs),
        highlights: join(tour.highlights),
        tags: join(tour.tags),
        inclusions: join(tour.inclusions),
        exclusions: join(tour.exclusions),
        accommodation: join(tour.accommodation),
        best_season: join(tour.best_season),
    }

    // key makes React start a fresh form if you navigate from one tour's edit page to another
    return <Suspense fallback={<div className="mx-auto h-96 max-w-2xl animate-pulse rounded-[28px] bg-muted" />}>
        <TourForm key={tour.$id} rowId={tour.$id} defaults={defaults} />
    </Suspense>
}