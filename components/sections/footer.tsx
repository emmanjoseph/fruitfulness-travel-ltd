"use client";

import { useEffect, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

const ease = [0.76, 0, 0.24, 1] as const;

const FOOTER_IMAGE = "https://images.unsplash.com/photo-1532574754390-44dc5c6780bb?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"; // any wide landscape in /public

const explore = [
    { title: "Tours", href: "/tours" },
    { title: "About us", href: "/about" },
    { title: "Enquire", href: "/enquire" },
    { title: "Contact us", href: "/contact" },
];

const destinations = [
    { title: "Sandy beach and marine life", href: "/destinations/maasai-mara" },
    { title: "Wildlife safaris", href: "/destinations/amboseli" },
    { title: "Culture", href: "/destinations/ngorongoro" },
    { title: "Mountains", href: "/destinations/nairobi" },
];

const legal = [
    { title: "Privacy Policy", href: "/privacy" },
    { title: "Terms & Conditions", href: "/terms" },
];

// add your real profile URLs; icons with an empty href are hidden
const svg = {
    width: 20,
    height: 20,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.75,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
} as const;

const socials: { label: string; href: string; icon: ReactNode }[] = [
    {
        label: "Instagram",
        href: "",
        icon: (
            <svg {...svg}>
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
            </svg>
        ),
    },
    {
        label: "Facebook",
        href: "",
        icon: (
            <svg {...svg}>
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
            </svg>
        ),
    },
].filter((s) => s.href);

function Column({ title, links }: { title: string; links: { title: string; href: string }[] }) {
    return (
        <div className="space-y-5">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                {title}
            </h3>
            <ul className="space-y-3">
                {links.map((l) => (
                    <li key={l.href}>
                        <Link
                            href={l.href}
                            className="text-sm text-foreground/70 transition-colors hover:text-foreground"
                        >
                            {l.title}
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default function Footer() {
    const [year, setYear] = useState<number | null>(null);

    useEffect(() => {
        setYear(new Date().getFullYear());
    }, []);

    return (
        <footer className="border-t border-border/60 relative overflow-hidden bg-background text-foreground">
            <div className="container mx-auto px-2 pt-20">
                <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
                    {/* brand */}
                    <div className="space-y-6 sm:col-span-2 lg:col-span-1">
                        <Link href="/" className="inline-flex items-baseline gap-2">
                            <span className="text-2xl font-bold tracking-tight">Fruitfulness</span>
                            <span className="text-sm text-muted-foreground">Travel</span>
                        </Link>

                        <p className="max-w-xs text-sm leading-relaxed text-foreground/70">
                            From unforgettable wildlife safaris to relaxing coastal escapes, we create journeys
                            that bring you closer to the beauty of East Africa.
                        </p>

                        {socials.length > 0 && (
                            <div className="flex items-center gap-4">
                                {socials.map((s) => (
                                    <a
                                        key={s.label}
                                        href={s.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={s.label}
                                        className="text-foreground/50 transition-colors hover:text-foreground"
                                    >
                                        {s.icon}
                                    </a>
                                ))}
                            </div>
                        )}
                    </div>

                    <Column title="Explore" links={explore} />
                    <Column title="Destinations" links={destinations} />
                    <Column title="Legal" links={legal} />
                </div>

                <div className="mt-16 flex flex-col gap-4 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
                    <p>© {year} Fruitfulness Travel Limited. All rights reserved.</p>
                    <Link className={'font-bold flex items-center gap-1 text-neutral-900'} href={'#'}>Build and launch modern apps <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></Link>
                    <Link
                        href="/enquire"
                        className="group inline-flex items-center gap-1 text-sm font-medium text-foreground"
                    >
                        Plan your adventure
                        <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </Link>
                </div>
            </div>

            {/* landscape fades up into the page */}
            <div
                className="relative mt-12 h-56 md:h-80"
                style={{
                    maskImage: "linear-gradient(to bottom, transparent 0%, black 55%)",
                    WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 55%)",
                }}
            >
                <motion.div
                    className="absolute inset-0"
                    initial={{ scale: 1.12, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 1.6, ease }}
                >
                    <Image src={FOOTER_IMAGE} alt="" fill sizes="100vw" className="object-cover" />
                </motion.div>
            </div>
        </footer>
    );
}