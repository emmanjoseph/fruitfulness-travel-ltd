"use client";

import { useRef, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/utils";

const ease = [0.76, 0, 0.24, 1] as const;
const MotionImage = motion.create(Image);

export type Crumb = { label: string; href?: string };

export type TourHeroProps = {
    title: string;
    image: string;
    summary?: string;
    breadcrumb?: Crumb[];
    chips?: string[];      // e.g. ["Wildlife", "3 days / 2 nights", "Maasai Mara"]
    gallery?: string[];    // optional: shows the bounce cards on wide screens
    children?: ReactNode;  // CTA buttons
    className?: string;
};

function fanTransforms(n: number) {
    const rotations = [5, -4, 3, -5, 4];
    const spacing = n > 3 ? 85 : 110;
    return Array.from({ length: n }, (_, i) => {
        const x = Math.round((i - (n - 1) / 2) * spacing);
        const rotate = `rotate(${rotations[i % rotations.length]}deg)`;
        return x === 0 ? rotate : `${rotate} translate(${x}px)`;
    });
}

export default function TourHero({
                                     title,
                                     image,
                                     summary,
                                     breadcrumb = [],
                                     chips = [],
                                     gallery = [],
                                     children,
                                     className,
                                 }: TourHeroProps) {
    const ref = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
    const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
    const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
    const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);

    const cards = gallery.slice(0, 5);
    const pills = chips.filter(Boolean);

    return (
        <section
            ref={ref}
            className={cn("relative min-h-[100svh] w-full overflow-hidden bg-black text-white", className)}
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
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/95" />


            <motion.div
                style={{ y: contentY }}
                className="relative flex min-h-[100svh] flex-col justify-end gap-6 px-6 pb-12 pt-32 md:px-10 md:pb-16"
            >
                {breadcrumb.length > 0 && (
                    <motion.nav
                        aria-label="Breadcrumb"
                        className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase text-white/70"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                    >
                        {breadcrumb.map((c, n) => (
                            <span key={c.label} className="flex items-center gap-2">
                {n > 0 && <span aria-hidden="true">/</span>}
                                {c.href ? (
                                    <Link href={c.href} className="hover:text-white">{c.label}</Link>
                                ) : (
                                    <span className="text-white">{c.label}</span>
                                )}
              </span>
                        ))}
                    </motion.nav>
                )}

                {pills.length > 0 && (
                    <motion.ul
                        className="flex flex-wrap gap-2"
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 0.8, ease }}
                    >
                        {pills.map((c) => (
                            <li
                                key={c}
                                className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-medium uppercase backdrop-blur"
                            >
                                {c}
                            </li>
                        ))}
                    </motion.ul>
                )}

                <div className="flex flex-col md:flex-row gap-7 justify-between">
                    {/* title: words slide up out of a mask */}
                    <h1
                        aria-label={title}
                        className="max-w-4xl text-balance text-[clamp(30px,6vw,80px)] font-semibold leading-[1.02] tracking-tighter"
                    >
                        {title.split(" ").map((w, n) => (
                            <span
                                key={n}
                                aria-hidden="true"
                                className="-mb-[0.12em] mr-[0.22em] inline-block overflow-hidden pb-[0.12em] align-top"
                            >
              <motion.span
                  className="inline-block"
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.1, ease, delay: 0.3 + n * 0.1 }}
              >
                {w}
              </motion.span>
            </span>
                        ))}
                    </h1>

                    <div className={'space-y-4'}>
                        {summary && (
                            <p className="max-w-xl text-base leading-snug text-white/80 md:text-lg">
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