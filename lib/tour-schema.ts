import * as z from "zod"

const isJson = (s: string) => {
    try { JSON.parse(s); return true } catch { return false }
}
export const daySchema = z.object({
    title: z.string().trim().min(1, "Give this day a title."),
    location: z.string().trim(),
    description: z.string().trim().min(1, "Describe what happens this day."),
})

export const tourSchema = z.object({
    name: z.string().trim().min(2, "At least 2 characters.").max(120, "At most 120 characters."),
    slug: z.string().trim().max(255, "At most 255 characters."),
    type: z.string().trim().min(1, "Type is required."),
    price: z.string().trim().regex(/^\d+$/, "Enter a whole number, e.g. 2500."),
    duration: z.string(),
    transport: z.string(),
    summary: z.string().max(500, "At most 500 characters."),
    overview: z.string().trim().min(1, "Overview is required."),
    cover_image: z.string().trim().min(1, "Cover image is required."),
    gallery: z.string(),
    daily_programs:z.array(daySchema),
    highlights: z.string(),
    tags: z.string(),
    inclusions: z.string(),
    exclusions: z.string(),
    accommodation: z.string(),
    best_season: z.string(),
})

export type TourFormValues = z.infer<typeof tourSchema>

export const tourDefaults: TourFormValues = {
    name: "", slug: "", type: "", price: "", duration: "", transport: "",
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