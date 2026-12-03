import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"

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

const statusStyle: Record<Itinerary["status"], string> = {
    active: "bg-emerald-100 text-emerald-700",
    paused: "bg-amber-100 text-amber-700",
    draft: "bg-neutral-100 text-neutral-600",
}

const kes = new Intl.NumberFormat("en-KE", {
    style: "currency",
    currency: "KES",
    maximumFractionDigits: 0,
})

const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500"

export default function RecentTripTable() {
    return (
        <section
            aria-labelledby="itineraries-title"
            className="rounded-[35px] bg-card p-6 bg-linear-180 from-gray-100/60"
        >
            <header className="flex items-end justify-between gap-3">
                <div>
                    <h2 id="itineraries-title" className="text-lg font-semibold tracking-tight">Itineraries</h2>
                    <p className="text-xs text-muted-foreground">Ranked by bookings · This year</p>
                </div>
                <Link
                    href="/admin/itineraries"
                    className={cn("flex items-center gap-1 rounded-md text-sm font-medium text-violet-600 hover:underline", focus)}
                >
                    View all <ArrowRight className="size-4" aria-hidden />
                </Link>
            </header>

            <Table className="mt-3">
                <TableHeader>
                    <TableRow className="hover:bg-transparent">
                        <TableHead className="h-9 px-0 text-xs font-medium text-muted-foreground">Itinerary</TableHead>
                        <TableHead className="hidden h-9 text-xs font-medium text-muted-foreground sm:table-cell">Duration</TableHead>
                        <TableHead className="hidden h-9 text-xs font-medium text-muted-foreground md:table-cell">Status</TableHead>
                        <TableHead className="h-9 text-right text-xs font-medium text-muted-foreground">Bookings</TableHead>
                        <TableHead className="h-9 px-0 text-right text-xs font-medium text-muted-foreground">Revenue</TableHead>
                    </TableRow>
                </TableHeader>

                <TableBody>
                    {itineraries.map((it) => (
                        <TableRow key={it.slug} className="border-black/5 hover:bg-muted/50">
                            <TableCell className="px-0 py-3">
                                <Link
                                    href={`/admin/tours/${it.slug}`}
                                    className={cn("block rounded-md", focus)}
                                >
                                    <span className="block truncate text-sm font-medium">{it.name}</span>
                                    <span className="block truncate text-xs text-muted-foreground">{it.parks}</span>
                                </Link>
                            </TableCell>
                            <TableCell className="hidden text-sm tabular-nums text-muted-foreground sm:table-cell">
                                {it.days} days
                            </TableCell>
                            <TableCell className="hidden md:table-cell">
                                <span className={cn("rounded-full px-2.5 py-1 text-xs font-medium capitalize", statusStyle[it.status])}>
                                    {it.status}
                                </span>
                            </TableCell>
                            <TableCell className="text-right text-sm font-semibold tabular-nums">{it.bookings}</TableCell>
                            <TableCell className="px-0 text-right text-sm tabular-nums">{kes.format(it.revenue)}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </section>
    )
}