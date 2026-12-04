import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { cn } from "@/lib/utils"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { display, serif, sans, mono } from "@/lib/fonts"

type Itinerary = {
    slug: string
    name: string
    parks: string
    days: number
    bookings: number
    revenue: number // KES
    status: "active" | "draft" | "paused"
}

// TODO: replace with real data, sorted by bookings desc
const itineraries: Itinerary[] = [
    { slug: "mara-classic-5d", name: "Maasai Mara Classic", parks: "Mara, Nakuru", days: 5, bookings: 34, revenue: 1_850_000, status: "active" },
    { slug: "amboseli-kilimanjaro-3d", name: "Amboseli & Kilimanjaro Views", parks: "Amboseli", days: 3, bookings: 26, revenue: 920_000, status: "active" },
    { slug: "tsavo-explorer-4d", name: "Tsavo Explorer", parks: "Tsavo East & West", days: 4, bookings: 19, revenue: 780_000, status: "active" },
    { slug: "diani-safari-beach-7d", name: "Safari & Diani Beach", parks: "Tsavo, Diani", days: 7, bookings: 14, revenue: 1_120_000, status: "paused" },
    { slug: "nakuru-weekend-2d", name: "Lake Nakuru Weekend", parks: "Nakuru", days: 2, bookings: 11, revenue: 210_000, status: "draft" },
]

// same palette as the bookings panel: chalk = live, vermilion = needs attention, outline = not started
const statusStyle: Record<Itinerary["status"], string> = {
    active: "bg-[#efece4] text-[#0d0d0b]",
    paused: "bg-[#ff3d17] text-[#0d0d0b]",
    draft: "border border-[#efece4]/40 text-[#efece4]",
}

const kes = new Intl.NumberFormat("en-KE", {
    style: "currency",
    currency: "KES",
    maximumFractionDigits: 0,
})

const label =
    "font-[family-name:var(--font-mono)] text-xs font-medium uppercase leading-[1.4] tracking-[0.04em]"

const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff3d17]"

export default function RecentTripTable() {
    return (
        <section
            aria-labelledby="itineraries-title"
            className={`${display.variable} ${serif.variable} ${sans.variable} ${mono.variable} flex flex-col gap-5 rounded-[4px] bg-[#22211e] p-5 text-[#efece4] min-[810px]:p-6`}
        >
            <header className="flex items-end justify-between gap-3">
                <div className="flex flex-col gap-2">
                    <p className={cn(label, "text-[#efece4]/60")}>Ranked by bookings · This year</p>
                    <h2
                        id="itineraries-title"
                        className="font-[family-name:var(--font-display)] text-[44px] font-black uppercase leading-[0.9] tracking-[-0.01em]"
                    >
                        Itineraries
                    </h2>
                </div>
                <Link
                    href="/admin/itineraries"
                    className={cn(
                        "inline-flex items-center gap-1 border-b border-[#efece4]/50 pb-0.5 font-[family-name:var(--font-sans)] text-base font-medium leading-[1.3] tracking-[-0.01em] transition-colors hover:border-[#efece4]",
                        focus
                    )}
                >
                    View all <ArrowUpRight className="size-4" aria-hidden />
                </Link>
            </header>

            <Table>
                <TableHeader>
                    <TableRow className="border-[#efece4]/15 hover:bg-transparent">
                        <TableHead className={cn(label, "h-9 px-0 text-[#efece4]/60")}>Itinerary</TableHead>
                        <TableHead className={cn(label, "hidden h-9 text-[#efece4]/60 sm:table-cell")}>Duration</TableHead>
                        <TableHead className={cn(label, "hidden h-9 text-[#efece4]/60 md:table-cell")}>Status</TableHead>
                        <TableHead className={cn(label, "h-9 text-right text-[#efece4]/60")}>Bookings</TableHead>
                        <TableHead className={cn(label, "h-9 px-0 text-right text-[#efece4]/60")}>Revenue</TableHead>
                    </TableRow>
                </TableHeader>

                <TableBody>
                    {itineraries.map((it, i) => (
                        <TableRow
                            key={it.slug}
                            className="border-[#efece4]/15 transition-colors hover:bg-[#efece4]/5"
                        >
                            <TableCell className="px-0 py-4">
                                <Link
                                    href={`/admin/tours/${it.slug}`}
                                    className={cn("flex items-baseline gap-3 rounded-[2px]", focus)}
                                >
                                    <span className={cn(label, "w-6 shrink-0 text-[#ff3d17]")}>
                                        {String(i + 1).padStart(2, "0")}
                                    </span>
                                    <span className="min-w-0">
                                        <span className="block truncate font-[family-name:var(--font-serif)] text-[24px] leading-[1.1] tracking-[-0.01em]">
                                            {it.name}
                                        </span>
                                        <span className={cn(label, "block truncate text-[#efece4]/60")}>
                                            {it.parks}
                                        </span>
                                    </span>
                                </Link>
                            </TableCell>

                            <TableCell className={cn(label, "hidden tabular-nums text-[#efece4]/60 sm:table-cell")}>
                                {it.days} days
                            </TableCell>

                            <TableCell className="hidden md:table-cell">
                                <span className={cn(label, "inline-block rounded-full px-3 py-1.5", statusStyle[it.status])}>
                                    {it.status}
                                </span>
                            </TableCell>

                            <TableCell className="text-right font-[family-name:var(--font-display)] text-[32px] font-black leading-none tabular-nums">
                                {it.bookings}
                            </TableCell>

                            <TableCell className="px-0 text-right font-[family-name:var(--font-sans)] text-[15px] font-medium tabular-nums">
                                {kes.format(it.revenue)}
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </section>
    )
}