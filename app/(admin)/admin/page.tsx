import React, { useId } from "react"
import Link from "next/link"
import { cn } from "@/lib/utils"
import UpcomingTrips from "@/components/admin/upcoming-trips"
// import TripsPanel from "@/components/admin/trips-panel"
import {
    ArrowUpRight, ArrowDownRight, CalendarCheck, Inbox, Map as MapIcon, Users, Wallet,
} from "lucide-react"
import TripsPanel from "@/components/admin/trips-panel";
import RecentTripTable from "@/components/admin/recent-trip-table";

type Stat = {
    label: string
    value: string
    delta: string
    up: boolean
    good: boolean
    trend: number[]
    href: string
    icon: React.ComponentType<{ className?: string }>
    tint: string
}

const stats: Stat[] = [
    { label: "Total bookings", value: "128", delta: "+12%", up: true, good: true, trend: [4, 6, 5, 9, 8, 12, 14],
        href: "/admin/bookings", icon: CalendarCheck, tint: "bg-violet-100 text-violet-600" },
    { label: "New inquiries", value: "14", delta: "+3", up: true, good: true, trend: [2, 3, 2, 5, 4, 6, 7],
        href: "/admin/inquiries", icon: Inbox, tint: "bg-sky-100 text-sky-600" },
    { label: "Trips this month", value: "9", delta: "+1", up: true, good: true, trend: [3, 2, 4, 3, 5, 4, 6],
        href: "/admin/trips", icon: MapIcon, tint: "bg-emerald-100 text-emerald-600" },
    { label: "Avg. group size", value: "3.4", delta: "+0.2", up: true, good: true, trend: [3, 3, 4, 3, 3, 4, 4],
        href: "/admin/bookings", icon: Users, tint: "bg-amber-100 text-amber-600" },
    { label: "Pending deposits", value: "5", delta: "-2", up: false, good: true, trend: [8, 7, 7, 6, 6, 5, 5],
        href: "/admin/bookings?status=pending-deposit", icon: Wallet, tint: "bg-rose-100 text-rose-600" },
]

const destinations = [
    { name: "Maasai Mara", pct: 38, color: "#171717" },
    { name: "Amboseli", pct: 22, color: "#8b5cf6" },
    { name: "Tsavo", pct: 15, color: "#d946ef" },
    { name: "Lake Nakuru", pct: 12, color: "#10b981" },
    { name: "Diani", pct: 8, color: "#f59e0b" },
    { name: "Other", pct: 5, color: "#d4d4d8" },
]

const monthly = [
    { m: "Jun", v: 8 }, { m: "Jul", v: 16 }, { m: "Aug", v: 22 },
    { m: "Sep", v: 18 }, { m: "Oct", v: 12 }, { m: "Nov", v: 9 },
]

function KpiCard({ s, featured }: { s: Stat; featured?: boolean }) {
    const Icon = s.icon
    const Arrow = s.up ? ArrowUpRight : ArrowDownRight
    return (
        <Link
            href={s.href}
            aria-label={`${s.label}: ${s.value}, ${s.delta}. Open details`}
            className={cn(
                "group flex flex-col gap-4 rounded-[28px] bg-card p-4 ring-1 ring-black/5",
                "shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition duration-200",
                "hover:shadow-[0_8px_24px_-12px_rgba(0,0,0,0.18)] active:scale-[0.98]",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500",
                "motion-reduce:transition-none motion-reduce:active:scale-100 bg-linear-90 from-gray-50",
                featured && "col-span-2 2xl:col-span-1"
            )}
        >
            <div className="flex items-center gap-2.5">
                <span className={cn("flex size-8 items-center justify-center rounded-[10px]", s.tint)}>
                    <Icon className="size-4" />
                </span>
                <p className="flex-1 truncate text-[13px] font-medium text-muted-foreground">{s.label}</p>
            </div>

            <div className="flex items-baseline justify-between gap-2">
                <p className="text-[34px] font-semibold leading-none tracking-tight tabular-nums">{s.value}</p>
                <span className={cn(
                    "flex items-center text-xs font-semibold tabular-nums",
                    s.good ? "text-emerald-600" : "text-rose-600"
                )}>
                    <Arrow className="size-3.5" aria-hidden />{s.delta}
                </span>
            </div>

            <Sparkline data={s.trend} good={s.good} />
        </Link>
    )
}

function smoothPath(pts: [number, number][]) {
    return pts.reduce((d, [x, y], i) => {
        if (i === 0) return `M${x},${y}`
        const [px, py] = pts[i - 1]
        const cx = (px + x) / 2
        return `${d} C${cx},${py} ${cx},${y} ${x},${y}`
    }, "")
}
function Sparkline({ data, good }: { data: number[]; good: boolean }) {
    const id = useId().replace(/[^a-zA-Z0-9]/g, "")
    const w = 100, h = 36
    const max = Math.max(...data), min = Math.min(...data)
    const pts = data.map((v, i): [number, number] => [
        (i / Math.max(data.length - 1, 1)) * w,
        h - 3 - ((v - min) / (max - min || 1)) * (h - 8),
    ])
    const line = smoothPath(pts)
    return (
        <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" aria-hidden
             className={cn("h-9 w-full", good ? "text-emerald-500" : "text-rose-500")}>
            <defs>
                <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="currentColor" stopOpacity="0.16" />
                    <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
                </linearGradient>
            </defs>
            <path d={`${line} L${w},${h} L0,${h} Z`} fill={`url(#${id})`} />
            <path d={line} fill="none" stroke="currentColor" strokeWidth={2}
                  strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        </svg>
    )
}

export default function Page() {
    return (
        <div className="grid gap-4 xl:grid-cols-[1fr_360px]">
            <div className="min-w-0 space-y-4">
                <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
                    {stats.map((s, i) => {
                        const hero = i === 0
                        return <KpiCard key={s.label} s={s} featured={hero} />
                    })}
                </div>
                <RecentTripTable />
                <TripsPanel />
            </div>

            <UpcomingTrips />
        </div>
    )
}