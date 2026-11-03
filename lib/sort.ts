// lib/sort.ts
export type Tour = {
    $id: string;
    $createdAt: string;
    name: string;
    slug: string;
    type: string;
    price: number;
    cover_image?: string;
    summary?: string;
    duration?: string;
    views?: number;
    [key: string]: any;
};

// "5 days / 4 nights" -> 5
const days = (t: Tour) => Number(/(\d+)\s*day/i.exec(t.duration ?? "")?.[1] ?? 0);

export const SORTS = {
    newest: (a, b) => +new Date(b.$createdAt) - +new Date(a.$createdAt),
    oldest: (a, b) => +new Date(a.$createdAt) - +new Date(b.$createdAt),
    "price-asc": (a, b) => a.price - b.price,
    "price-desc": (a, b) => b.price - a.price,
    popular: (a, b) => (b.views ?? 0) - (a.views ?? 0),
    "duration-asc": (a, b) => days(a) - days(b),
    "duration-desc": (a, b) => days(b) - days(a),
    "name-asc": (a, b) => a.name.localeCompare(b.name),
    "name-desc": (a, b) => b.name.localeCompare(a.name),
} satisfies Record<string, (a: Tour, b: Tour) => number>;

export type SortKey = keyof typeof SORTS;

export const SORT_OPTIONS: { value: SortKey; label: string }[] = [
    { value: "newest", label: "Newest" },
    { value: "popular", label: "Most popular" },
    { value: "price-asc", label: "Price: low to high" },
    { value: "price-desc", label: "Price: high to low" },
    { value: "duration-asc", label: "Duration: shortest" },
    { value: "duration-desc", label: "Duration: longest" },
    { value: "name-asc", label: "Name: A to Z" },
    { value: "name-desc", label: "Name: Z to A" },
];

export const isSortKey = (v?: string): v is SortKey =>
    !!v && Object.hasOwn(SORTS, v);
