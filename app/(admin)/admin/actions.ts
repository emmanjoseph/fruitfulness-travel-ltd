// app/(admin)/admin/actions.ts
"use server"

import { updateTag } from "next/cache"
import { redirect } from "next/navigation"
import { Client, TablesDB, ID, Query } from "node-appwrite"
import {
    tourSchema,
    storedTiers,
    fromPrice,
    transportSummary,
    type TourFormValues,
} from "@/lib/tour-schema"

const client = new Client()
    .setEndpoint(process.env.APPWRITE_ENDPOINT!)
    .setProject(process.env.APPWRITE_PROJECT_ID!)
    .setKey(process.env.APPWRITE_API_KEY!)
const tablesDB = new TablesDB(client)
const databaseId = process.env.APPWRITE_DATABASE_ID!
const tableId = process.env.APPWRITE_TABLE_ID!

const slugify = (s: string) =>
    s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 255)
const lines = (s: string) => s.split("\n").map((x) => x.trim()).filter(Boolean)

export type SaveTourResult = {
    error?: Partial<Record<keyof TourFormValues, string[]>>
    formError?: string
}

// TODO: replace with your real session check. Server actions are public endpoints.
async function assertAdmin() {}

/** Create (no rowId) or update (rowId). Redirects to the detail page on success. */
export async function saveTour(input: TourFormValues, rowId?: string): Promise<SaveTourResult> {
    await assertAdmin()

    const parsed = tourSchema.safeParse(input)
    if (!parsed.success) return { error: parsed.error.flatten().fieldErrors }
    const d = parsed.data

    const slug = slugify(d.slug || d.name)
    if (!slug) return { error: { name: ["Name must contain letters or numbers."] } }

    const tiers = storedTiers(d.transport_tiers)

    const data = {
        name: d.name,
        slug,
        overview: d.overview,
        summary: d.summary,
        type: d.type,
        price: fromPrice(tiers),
        cover_image: d.cover_image,
        duration: d.duration,
        transport: transportSummary(tiers),
        transport_tiers: JSON.stringify(tiers),
        daily_programs: JSON.stringify(d.daily_programs.map((p, i) => ({ day: i + 1, ...p }))),
        gallery: lines(d.gallery),
        highlights: lines(d.highlights),
        tags: lines(d.tags),
        inclusions: lines(d.inclusions),
        exclusions: lines(d.exclusions),
        accommodation: lines(d.accommodation),
        best_season: lines(d.best_season),
    }

    // redirect() works by throwing, so it must stay outside the try/catch
    try {
        const clash = await tablesDB.listRows({
            databaseId,
            tableId,
            queries: [Query.equal("slug", slug), Query.limit(1)],
        })
        if (clash.rows[0] && clash.rows[0].$id !== (rowId ?? null)) {
            return { error: { slug: ["Slug already in use."] } }
        }

        if (rowId) await tablesDB.updateRow({ databaseId, tableId, rowId, data })
        else await tablesDB.createRow({ databaseId, tableId, rowId: ID.unique(), data: { ...data, views: 0 } })
    } catch (e) {
        console.error("saveTour failed:", e)
        return { formError: e instanceof Error ? e.message : "Couldn't save the itinerary. Try again." }
    }

    updateTag("tours")
    redirect(`/admin/tours/${slug}`)
}

export async function deleteTour(rowId: string) {
    await assertAdmin()
    if (!rowId) return

    await tablesDB.deleteRow({ databaseId, tableId, rowId })

    updateTag("tours")
    redirect("/admin/tours")
}