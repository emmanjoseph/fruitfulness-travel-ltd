"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/utils";

const ease = [0.76, 0, 0.24, 1] as const;
const MotionImage = motion.create(Image);

export type HeroItem = { title: string; text: string };

export type PageHeroProps = {
    title: string;              // giant wordmark
    image: string;              // background image URL or /public path
    imageAlt?: string;
    statement?: string;         // uppercase intro text
    meta?: string[];            // small row on the right, e.g. ["© 2026", "East Africa"]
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

    // scroll-linked parallax
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
    const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
    const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
    const wordY = useTransform(scrollYProgress, [0, 1], ["0%", "-25%"]);

    // rotate the items
    useEffect(() => {
        if (items.length < 2) return;
        const t = setInterval(() => setI((p) => (p + 1) % items.length), interval);
        return () => clearInterval(t);
    }, [items.length, interval]);

    // shrink long titles so they still fit the screen width
    const fontSize = `min(22vw, ${(164 / Math.max(title.length, 1)).toFixed(1)}vw)`;
    const current = items[i];

    return (
        <section
            ref={ref}
            className={cn("relative h-[100svh] w-full overflow-hidden bg-black text-white", className)}
        >
            {/* background image: settles from zoomed-in, then drifts on scroll */}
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

            {/* overlay: clear in the middle, darker at the bottom where all the text sits */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/90" />

            {/* everything lives in one bottom-anchored stack */}
            <div className="absolute inset-x-0 bottom-0 flex flex-col gap-6 px-6 pb-6 md:gap-8 md:px-10 md:pb-8">
                <motion.h1
                    style={{ y: wordY, fontSize }}
                    className="flex justify-center font-semibold leading-[0.9] tracking-tighter"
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
                {/* row 1: rotating item (left) + CTA slot (right) */}
                {(current || children) && (
                    <div className="flex items-end justify-between gap-6">
                        {current ? (
                            <div className="flex w-[min(28rem,85vw)] gap-6">
                                {items.length > 1 && (
                                    <div className="font-mono text-xs tabular-nums">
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
                                            <h3 className="text-sm font-semibold">{current.title}</h3>
                                            <p className="mt-1 text-xs text-white/70">{current.text}</p>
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

                {/* row 2: statement (left) + meta (right) */}
                {(statement || (meta && meta.length > 0)) && (
                    <div className="flex items-start justify-between gap-6">
                        {statement ? (
                            <p className="max-w-xl text-sm font-medium uppercase leading-snug md:text-base">
                                {statement.split(" ").map((w, n) => (
                                    <span key={n} className="mr-[0.3em] inline-block overflow-hidden align-top">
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
                                className="flex gap-6 text-xs uppercase"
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

                {/* row 3: giant title at the very bottom, letters slide up out of a mask */}

            </div>
        </section>
    );
}