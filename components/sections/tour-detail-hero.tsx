"use client";

import { useRef, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { Big_Shoulders, Instrument_Serif, Geist, Geist_Mono } from "next/font/google";
import { cn } from "@/lib/utils";

/* ──────────────────────────────────────────────────────────────
   Louver theme, lifted from the Framer project
   Colours:  Background #0D0D0B · Foreground #EFECE4 · Accent #FF3D17
             Accent Deep #C92A0C · Border rgba(239,236,228,.16)
   Type:     Big Shoulders 900 (display, uppercase)
             Instrument Serif italic (accent line)
             Geist (body/links) · Geist Mono (labels)
   Radius:   40px pills/buttons, 4px images/cards
   ────────────────────────────────────────────────────────────── */

const display = Big_Shoulders({ subsets: ["latin"], weight: ["900"], display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: "italic", display: "swap" });
const sans = Geist({ subsets: ["latin"], weight: ["400", "500"], display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], weight: ["500"], display: "swap" });

const ease = [0.76, 0, 0.24, 1] as const;
const MotionImage = motion.create(Image);

export type Crumb = { label: string; href?: string };

export type TourHeroProps = {
    title: string;
    image: string;
    summary?: string;
    breadcrumb?: Crumb[];
    chips?: string[];      // e.g. ["Wildlife", "3 days / 2 nights", "Maasai Mara"]
    gallery?: string[];    // reserved, not rendered in this version
    children?: ReactNode;  // CTA buttons, use <HeroButton /> for the Louver look
    className?: string;
};

/** CTA buttons in the Louver style. Use one accent per page, the rest light. */
export function HeroButton({
                               href,
                               variant = "accent",
                               children,
                           }: {
    href: string;
    variant?: "accent" | "light";
    children: ReactNode;
}) {
    return (
        <Link
            href={href}
            className={cn(
                sans.className,
                "inline-flex items-center justify-center rounded-[40px] px-6 py-3.5 text-base font-medium tracking-[-0.01em] text-[#0D0D0B] transition-colors",
                variant === "accent" ? "bg-[#FF3D17] hover:bg-[#C92A0C]" : "bg-[#EFECE4] hover:bg-white",
            )}
        >
            {children}
        </Link>
    );
}

export default function TourHero({
                                     title,
                                     image,
                                     summary,
                                     breadcrumb = [],
                                     chips = [],
                                     children,
                                     className,
                                 }: TourHeroProps) {
    const ref = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
    const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
    const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
    const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);

    const pills = chips.filter(Boolean);
    const words = title.split(" ");
    const last = words.length - 1;

    return (
        <section
            ref={ref}
            className={cn("relative min-h-[100svh] w-full overflow-hidden bg-[#0D0D0B] text-[#EFECE4]", className)}
        >
            <motion.div style={{ y: bgY, scale: bgScale }} className="absolute inset-0">
                <MotionImage
                    src={image}
                    alt=""
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover"
                    initial={{ scale: 1.25, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 1.8, ease }}
                />
            </motion.div>

            {/* near-black wash so the condensed type always reads */}
            <div className="absolute inset-0 bg-[#0D0D0B]/35" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0B] via-transparent to-[#0D0D0B]/90" />

            <motion.div
                style={{ y: contentY }}
                className="relative flex min-h-[100svh] flex-col justify-end gap-7 px-5 pb-[50px] pt-[140px] md:px-10 md:pb-[65px] lg:px-20 lg:pb-[90px]"
            >
                {breadcrumb.length > 0 && (
                    <motion.nav
                        aria-label="Breadcrumb"
                        className={cn(
                            mono.className,
                            "flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-[0.04em] text-[rgba(239,236,228,0.6)]",
                        )}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                    >
                        {breadcrumb.map((c, n) => (
                            <span key={c.label} className="flex items-center gap-2">
                                {n > 0 && <span aria-hidden="true">/</span>}
                                {c.href ? (
                                    <Link href={c.href} className="transition-colors hover:text-[#EFECE4]">
                                        {c.label}
                                    </Link>
                                ) : (
                                    <span className="text-[#EFECE4]">{c.label}</span>
                                )}
                            </span>
                        ))}
                    </motion.nav>
                )}

                {/* title: condensed display, last word cut against the serif */}
                <h1
                    aria-label={title}
                    className={cn(
                        display.className,
                        "max-w-[16ch] text-balance text-[clamp(30px,12vw,56px)] font-black uppercase leading-[0.86] tracking-[-0.01em]",
                    )}
                >
                    {words.map((w, n) => {
                        const accent = words.length > 1 && n === last;
                        return (
                            <span
                                key={n}
                                aria-hidden="true"
                                className="-mb-[0.1em] mr-[0.18em] inline-block overflow-hidden pb-[0.1em] align-top"
                            >
                                <motion.span
                                    className={cn(
                                        "inline-block",
                                        accent && serif.className + " normal-case font-normal italic text-[#FF3D17] text-[1.08em] tracking-[-0.01em]",
                                    )}
                                    initial={{ y: "110%" }}
                                    animate={{ y: 0 }}
                                    transition={{ duration: 1.1, ease, delay: 0.3 + n * 0.1 }}
                                >
                                    {w}
                                </motion.span>
                            </span>
                        );
                    })}
                </h1>

                <div className="flex flex-col justify-between gap-7 border-t border-[rgba(239,236,228,0.16)] pt-7 md:flex-row md:items-end">
                    {pills.length > 0 && (
                        <motion.ul
                            className="flex flex-wrap gap-2 md:max-w-[50%]"
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5, duration: 0.8, ease }}
                        >
                            {pills.map((c) => (
                                <li
                                    key={c}
                                    className={cn(
                                        mono.className,
                                        "rounded-[40px] border border-[rgba(239,236,228,0.16)] bg-[#0D0D0B]/40 px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.04em] text-[rgba(239,236,228,0.6)] backdrop-blur",
                                    )}
                                >
                                    {c}
                                </li>
                            ))}
                        </motion.ul>
                    )}

                    <div className="space-y-7 md:max-w-xl">
                        {summary && (
                            <p className={cn(sans.className, "text-[17px] leading-normal text-[rgba(239,236,228,0.72)]")}>
                                {summary.split(" ").map((w, n) => (
                                    <span key={n} className="mr-[0.28em] inline-block overflow-hidden align-top">
                                        <motion.span
                                            className="inline-block"
                                            initial={{ y: "100%" }}
                                            animate={{ y: 0 }}
                                            transition={{ duration: 0.8, ease, delay: 1 + n * 0.025 }}
                                        >
                                            {w}
                                        </motion.span>
                                    </span>
                                ))}
                            </p>
                        )}
                        {children && (
                            <motion.div
                                className="flex flex-wrap items-center gap-3"
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 1.8, duration: 0.8, ease }}
                            >
                                {children}
                            </motion.div>
                        )}
                    </div>
                </div>
            </motion.div>
        </section>
    );
}