import React, { useId } from "react"
import Link from "next/link"
import { cn } from "@/lib/utils"
import UpcomingTrips from "@/components/admin/upcoming-trips"
import TripsPanel from "@/components/admin/trips-panel"
import RecentTripTable from "@/components/admin/recent-trip-table"
import { ArrowUpRight, ArrowDownRight } from "lucide-react"
import { display, serif, sans, mono } from "@/lib/fonts"

type Stat = {
    label: string
    value: string
    delta: string
    up: boolean
    good: boolean
    trend: number[]
    href: string
}

const stats: Stat[] = [
    { label: "Total bookings", value: "128", delta: "+12%", up: true, good: true, trend: [4, 6, 5, 9, 8, 12, 14], href: "/admin/bookings" },
    { label: "New inquiries", value: "14", delta: "+3", up: true, good: true, trend: [2, 3, 2, 5, 4, 6, 7], href: "/admin/inquiries" },
    { label: "Trips this month", value: "9", delta: "+1", up: true, good: true, trend: [3, 2, 4, 3, 5, 4, 6], href: "/admin/trips" },
    { label: "Avg. group size", value: "3.4", delta: "+0.2", up: true, good: true, trend: [3, 3, 4, 3, 3, 4, 4], href: "/admin/bookings" },
    { label: "Pending deposits", value: "5", delta: "-2", up: false, good: true, trend: [8, 7, 7, 6, 6, 5, 5], href: "/admin/bookings?status=pending-deposit" },
]

const label =
    "font-[family-name:var(--font-mono)] text-xs font-medium uppercase leading-[1.4] tracking-[0.04em]"

const pad = (n: number) => String(n).padStart(2, "0")

function KpiCard({ s, index, featured }: { s: Stat; index: number; featured?: boolean }) {
    const Arrow = s.up ? ArrowUpRight : ArrowDownRight
    return (
        <Link
            href={s.href}
            aria-label={`${s.label}: ${s.value}, ${s.delta}. Open details`}
            className={cn(
                "group flex min-w-0 flex-col justify-between gap-6 border-b border-r border-[#efece4]/15 p-4 transition-colors min-[810px]:p-5",
                "hover:bg-[#22211e]",
                "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#ff3d17]",
                featured && "col-span-2 xl:col-span-1"
            )}
        >
            <p className={cn(label, "text-[#efece4]/60")}>
                ({pad(index + 1)}) — {s.label}
            </p>

            <div className="flex items-end justify-between gap-2">
                <p className="font-[family-name:var(--font-display)] text-[64px] font-black leading-[0.85] tracking-[-0.01em] tabular-nums">
                    {s.value}
                </p>
                <span
                    className={cn(
                        label,
                        "flex items-center pb-1 tabular-nums",
                        s.good ? "text-[#efece4]" : "text-[#ff3d17]"
                    )}
                >
                    <Arrow className="size-3.5" aria-hidden />
                    {s.delta}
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
        <svg
            viewBox={`0 0 ${w} ${h}`}
            preserveAspectRatio="none"
            aria-hidden
            className={cn("h-9 w-full", good ? "text-[#efece4]/70" : "text-[#ff3d17]")}
        >
            <defs>
                <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="currentColor" stopOpacity="0.18" />
                    <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
                </linearGradient>
            </defs>
            <path d={`${line} L${w},${h} L0,${h} Z`} fill={`url(#${id})`} />
            <path
                d={line}
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
            />
        </svg>
    )
}

export default function Page() {
    return (
        <div
            className={`${display.variable} ${serif.variable} ${sans.variable} ${mono.variable} flex flex-col gap-8 text-[#efece4]`}
        >
            {/* Header */}
            <div className="flex flex-col gap-3">
                <p className={cn(label, "text-[#efece4]/60")}>Admin — Fruitfulness Travel</p>
                <h1 className="font-[family-name:var(--font-display)] text-[56px] font-black uppercase leading-[0.9] tracking-[-0.01em] min-[810px]:text-[84px]">
                    Overview
                </h1>
            </div>

            <div className="grid gap-8 xl:grid-cols-[1fr_360px]">
                <div className="flex min-w-0 flex-col gap-8">
                    {/* KPI strip */}
                    <div className="grid grid-cols-2 border-l border-t border-[#efece4]/15 xl:grid-cols-5">
                        {stats.map((s, i) => (
                            <KpiCard key={s.label} s={s} index={i} featured={i === 0} />
                        ))}
                    </div>

                    <RecentTripTable />
                    <TripsPanel />
                </div>

                <UpcomingTrips />
            </div>
        </div>
    )
}