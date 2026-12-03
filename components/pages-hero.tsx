"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/utils";

/* Louver theme
   Background #0D0D0B · Foreground #EFECE4 · Accent #FF3D17
   Border rgba(239,236,228,.16) · Muted rgba(239,236,228,.6)
   Fonts come from lib/fonts.ts via CSS variables: add
   `${display.variable} ${serif.variable} ${sans.variable} ${mono.variable}`
   to <html> in app/layout.tsx. */

const fDisplay = "font-[family-name:var(--font-display)]";
const fSerif = "font-[family-name:var(--font-serif)]";
const fSans = "font-[family-name:var(--font-sans)]";
const fMono = "font-[family-name:var(--font-mono)]";

const ease = [0.76, 0, 0.24, 1] as const;
const MotionImage = motion.create(Image);

export type HeroItem = { title: string; text: string };

export type PageHeroProps = {
    title: string;              // giant wordmark
    image: string;              // background image URL or /public path
    imageAlt?: string;
    statement?: string;         // intro line, set in the serif
    meta?: string[];            // small mono row on the right, e.g. ["© 2026", "East Africa"]
    items?: HeroItem[];         // rotating title + text pairs (counter hides if there is 1 or none)
    interval?: number;          // ms between rotations
    children?: ReactNode;       // optional slot, e.g. a CTA button
    className?: string;
};

export default function PageHero({
                                     title,
                                     image,
                                     imageAlt = "",
                                     statement,
                                     meta,
                                     items = [],
                                     interval = 4000,
                                     children,
                                     className,
                                 }: PageHeroProps) {
    const ref = useRef<HTMLElement>(null);
    const [i, setI] = useState(0);

    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
    const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
    const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
    const wordY = useTransform(scrollYProgress, [0, 1], ["0%", "-25%"]);

    useEffect(() => {
        if (items.length < 2) return;
        const t = setInterval(() => setI((p) => (p + 1) % items.length), interval);
        return () => clearInterval(t);
    }, [items.length, interval]);

    // Big Shoulders is condensed, so it can run much larger than a normal sans.
    // If long titles still overflow, lower the 210.
    const fontSize = `min(34vw, ${(170 / Math.max(title.length, 1)).toFixed(1)}vw)`;
    const current = items[i];

    return (
        <section
            ref={ref}
            className={cn("relative h-[100svh] w-full overflow-hidden bg-[#0D0D0B] text-[#EFECE4]", className)}
        >
            <motion.div style={{ y: bgY, scale: bgScale }} className="absolute inset-0">
                <MotionImage
                    src={image}
                    alt={imageAlt}
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover"
                    initial={{ scale: 1.25, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 1.8, ease }}
                />
            </motion.div>

            <div className="absolute inset-0 bg-[#0D0D0B]/25" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0D0D0B]/30 via-transparent to-[#0D0D0B]" />

            <div className="absolute inset-x-0 bottom-0 flex flex-col gap-7 px-5 pb-[28px] md:px-10 lg:px-20">
                {/* row 1: statement (left) + meta (right) */}
                {(statement || (meta && meta.length > 0)) && (
                    <div className="flex items-start justify-between gap-7">
                        {statement ? (
                            <p className={cn(fSerif, "max-w-2xl text-[28px] leading-[1.14] tracking-[-0.01em] md:text-[40px] md:leading-[1.1]")}>
                                {statement.split(" ").map((w, n) => (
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
                        ) : (
                            <span />
                        )}

                        {meta && meta.length > 0 && (
                            <motion.div
                                className={cn(fMono, "hidden gap-6 text-xs font-medium uppercase tracking-[0.04em] text-[rgba(239,236,228,0.6)] md:flex")}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 1.6, duration: 0.8 }}
                            >
                                {meta.map((m) => (
                                    <span key={m}>{m}</span>
                                ))}
                            </motion.div>
                        )}
                    </div>
                )}

                {/* row 2: rotating item (left) + CTA slot (right), under a hairline */}
                {(current || children) && (
                    <div className="flex items-end justify-between gap-7 border-t border-[rgba(239,236,228,0.16)] pt-7">
                        {current ? (
                            <div className="flex w-[min(28rem,85vw)] gap-6">
                                {items.length > 1 && (
                                    <div className={cn(fMono, "text-xs font-medium tabular-nums tracking-[0.04em] text-[#FF3D17]")}>
                                        {String(i + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
                                    </div>
                                )}
                                <div className="relative h-24 flex-1 overflow-hidden">
                                    <AnimatePresence mode="wait">
                                        <motion.div
                                            key={i}
                                            initial={{ y: 40, opacity: 0 }}
                                            animate={{ y: 0, opacity: 1 }}
                                            exit={{ y: -40, opacity: 0 }}
                                            transition={{ duration: 0.6, ease }}
                                        >
                                            <h3 className={cn(fSerif, "text-[26px] leading-[1.1] tracking-[-0.01em]")}>{current.title}</h3>
                                            <p className={cn(fSans, "mt-1 text-sm leading-normal text-[rgba(239,236,228,0.72)]")}>{current.text}</p>
                                        </motion.div>
                                    </AnimatePresence>
                                </div>
                            </div>
                        ) : (
                            <span />
                        )}

                        {children && (
                            <motion.div
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 1.8, duration: 0.8, ease }}
                            >
                                {children}
                            </motion.div>
                        )}
                    </div>
                )}

                {/* giant wordmark: letters slide up out of a mask */}
                <motion.h1
                    style={{ y: wordY, fontSize }}
                    className={cn(fDisplay, "flex justify-center font-black uppercase leading-[0.8] tracking-[-0.01em]")}
                    aria-label={title}
                >
                    {title.split("").map((c, n) => (
                        <span key={n} aria-hidden="true" className="overflow-hidden pb-[0.05em]">
                            <motion.span
                                className="inline-block"
                                initial={{ y: "110%" }}
                                animate={{ y: 0 }}
                                transition={{ duration: 1.1, ease, delay: 0.3 + n * 0.07 }}
                            >
                                {c === " " ? "\u00A0" : c}
                            </motion.span>
                        </span>
                    ))}
                </motion.h1>
            </div>
        </section>
    );
}