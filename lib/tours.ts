import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { Client, TablesDB, Query } from "node-appwrite";
import { SORTS, isSortKey, type Tour } from "./sort";

const client = new Client()
    .setEndpoint(process.env.APPWRITE_ENDPOINT!)
    .setProject(process.env.APPWRITE_PROJECT_ID!)
    .setKey(process.env.APPWRITE_API_KEY!);

const tablesDB = new TablesDB(client);
const databaseId = process.env.APPWRITE_DATABASE_ID!;
const tableId = process.env.APPWRITE_TABLE_ID!;

// one cached fetch of everything, paginated in case you pass 100 tours
async function getAllTours(): Promise<Tour[]> {
    "use cache";
    cacheLife("hours");
    cacheTag("tours");

    const all: Tour[] = [];
    let cursor: string | undefined;

    while (true) {
        const res = await tablesDB.listRows({
            databaseId,
            tableId,
            queries: [Query.limit(100), ...(cursor ? [Query.cursorAfter(cursor)] : [])],
        });
        all.push(...JSON.parse(JSON.stringify(res.rows)));
        if (res.rows.length < 100) break;
        cursor = res.rows[res.rows.length - 1].$id;
    }

    return all.filter((t) => t.published !== false); // ignores the flag until you add it
}

export async function listTours({
                                    type,
                                    sort,
                                    tags,
                                    page = 1,
                                    limit = 8,
                                }: {
    type?: string;
    sort?: string;
    tags?: string[];
    page?: number;
    limit?: number;
} = {}) {
    let tours = await getAllTours();

    // Filter by type
    if (type) {
        tours = tours.filter((t) => t.type === type);
    }

    // Filter by tags
    if (tags?.length) {
        tours = tours.filter((t) =>
            t.tags?.some((tag: string) => tags.includes(tag))
        );
    }

    // Sort
    tours = [...tours].sort(
        SORTS[isSortKey(sort) ? sort : "newest"]
    );

    // Pagination
    const total = tours.length;
    const totalPages = Math.ceil(total / limit);
    const currentPage = Math.min(
        Math.max(1, page),
        Math.max(1, totalPages)
    );

    const startIndex = (currentPage - 1) * limit;

    const paginatedTours = tours.slice(
        startIndex,
        startIndex + limit
    );

    return {
        tours: paginatedTours,
        total,
        totalPages,
        currentPage,
        limit,
    };
}

// every tag in use, most common first
export async function listTags() {
    const counts = new Map<string, number>();
    for (const t of await getAllTours()) {
        for (const tag of t.tags ?? []) counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
    return [...counts]
        .map(([tag, count]) => ({ tag, count }))
        .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}

export async function getTour(slug: string): Promise<(Tour & { days: unknown[] }) | null> {
    const tour = (await getAllTours()).find((t) => t.slug === slug);
    if (!tour) return null;
    let days: unknown[] = [];
    try {
        days = JSON.parse(tour.daily_programs ?? "[]");
    } catch {}
    return { ...tour, days };
}

export async function getRelatedTours(slug: string, limit = 4) {
    const all = await getAllTours();
    const current = all.find((t) => t.slug === slug);
    if (!current) return [];

    const currentTags = new Set<string>(current.tags ?? []);

    return all
        .filter((t) => t.$id !== current.$id)
        .map((t) => {
            let score = 0;
            if (t.type === current.type) score += 3; // same kind of tour matters most
            score += 2 * (t.tags ?? []).filter((x: string) => currentTags.has(x)).length; // shared tags
            if (current.price && Math.abs(t.price - current.price) / current.price <= 0.4) score += 1; // similar price
            return { t, score };
        })
        .sort(
            (a, b) =>
                b.score - a.score ||
                (b.t.views ?? 0) - (a.t.views ?? 0) ||
                a.t.name.localeCompare(b.t.name)
        )
        .slice(0, limit)
        .map(({ t }) => t);
}

export function UploadTours() {
    
}