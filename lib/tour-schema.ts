import * as z from "zod"

export const TIER_KEYS = ["budget", "luxury"] as const
export type TierKey = (typeof TIER_KEYS)[number]

/** What gets stored in Appwrite (as JSON). A tier is only present if it has a price. */
export type StoredTiers = Partial<Record<TierKey, { vehicle: string; price: number }>>

const defaultTiers = {
    budget: { vehicle: "Safari van 4x4", price: "" },
    luxury: { vehicle: "Land Cruiser 4x4", price: "" },
}

export const daySchema = z.object({
    title: z.string().trim().min(1, "Give this day a title."),
    location: z.string().trim(),
    description: z.string().trim().min(1, "Describe what happens this day."),
})

const tierSchema = z.object({ vehicle: z.string(), price: z.string() })


const transportSchema = z
    .object({ budget: tierSchema, luxury: tierSchema })
    .superRefine((t, ctx) => {
        let offered = 0
        for (const k of TIER_KEYS) {
            const price = t[k].price.trim()
            if (!price) continue
            offered++
            if (!/^\d+$/.test(price)) {
                ctx.addIssue({ code: "custom", path: [k, "price"], message: "Enter a whole number, e.g. 2500." })
            }
            if (!t[k].vehicle.trim()) {
                ctx.addIssue({ code: "custom", path: [k, "vehicle"], message: "Name the vehicle for this tier." })
            }
        }
        if (offered === 0) {
            ctx.addIssue({ code: "custom", path: ["budget", "price"], message: "Add a price for at least one tier." })
        }
    })

export const tourSchema = z.object({
    name: z.string().trim().min(2, "At least 2 characters.").max(120, "At most 120 characters."),
    slug: z.string().trim().max(255, "At most 255 characters."),
    type: z.string().trim().min(1, "Type is required."),
    duration: z.string(),
    transport_tiers: transportSchema,
    summary: z.string().max(500, "At most 500 characters."),
    overview: z.string().trim().min(1, "Overview is required."),
    cover_image: z.string().trim().min(1, "Cover image is required."),
    gallery: z.string(),
    daily_programs: z.array(daySchema),
    highlights: z.string(),
    tags: z.string(),
    inclusions: z.string(),
    exclusions: z.string(),
    accommodation: z.string(),
    best_season: z.string(),
})

export type TourFormValues = z.infer<typeof tourSchema>

export const tourDefaults: TourFormValues = {
    name: "", slug: "", type: "", duration: "",
    transport_tiers: defaultTiers,
    summary: "", overview: "", cover_image: "", gallery: "",
    daily_programs: [],
    highlights: "", tags: "", inclusions: "", exclusions: "", accommodation: "", best_season: "",
}

export function parseDays(json?: string): TourFormValues["daily_programs"] {
    try {
        return (JSON.parse(json ?? "[]") as Partial<Record<string, string>>[]).map((d) => ({
            title: d.title ?? "",
            location: d.location ?? "",
            description: d.description ?? "",
        }))
    } catch {
        return []
    }
}

export function parseTiers(
    json?: string,
    fallbackPrice?: number | string,
    fallbackVehicle?: string
): TourFormValues["transport_tiers"] {
    try {
        const t = JSON.parse(json ?? "") as StoredTiers
        const pick = (k: TierKey) => ({
            vehicle: t[k]?.vehicle ?? defaultTiers[k].vehicle,
            price: t[k]?.price != null ? String(t[k]!.price) : "",
        })
        return { budget: pick("budget"), luxury: pick("luxury") }
    } catch {
        return {
            budget: {
                vehicle: fallbackVehicle || defaultTiers.budget.vehicle,
                price: fallbackPrice ? String(fallbackPrice) : "",
            },
            luxury: { ...defaultTiers.luxury },
        }
    }
}

export function storedTiers(f: TourFormValues["transport_tiers"]): StoredTiers {
    const out: StoredTiers = {}
    for (const k of TIER_KEYS) {
        const price = f[k].price.trim()
        if (price) out[k] = { vehicle: f[k].vehicle.trim(), price: Number(price) }
    }
    return out
}

/** The "From $X" price: the lowest tier price. */
export function fromPrice(t: StoredTiers): number {
    const prices = TIER_KEYS.map((k) => t[k]?.price).filter((p): p is number => typeof p === "number")
    return prices.length ? Math.min(...prices) : 0
}

/** Plain-text summary for the existing `transport` column, so current pages keep working. */
export function transportSummary(t: StoredTiers): string {
    return TIER_KEYS.filter((k) => t[k])
        .map((k) => `${k[0].toUpperCase()}${k.slice(1)}: ${t[k]!.vehicle}`)
        .join(" · ")
}

/** Read side: parse the stored JSON safely (detail page, tier selector). */
export function parseStoredTiers(json?: string): StoredTiers {
    try {
        return JSON.parse(json ?? "{}") as StoredTiers
    } catch {
        return {}
    }
}