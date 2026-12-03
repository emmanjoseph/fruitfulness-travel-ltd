"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRightIcon } from "lucide-react";
import { display, serif, sans, mono } from "@/lib/fonts";

const ease = [0.76, 0, 0.24, 1] as const;
const DURATION = 6000;

const slides = [
    { id: "01", place: "Maasai Mara", tag: "The Big 5", src: "https://images.unsplash.com/photo-1554199149-1d1eba9553b6?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
    { id: "02", place: "Amboseli", tag: "Elephants & Kilimanjaro", src: "https://images.unsplash.com/photo-1678092363739-c7fd8f337a2f?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
    { id: "03", place: "Diani", tag: "Beach & Bush", src: "https://images.unsplash.com/photo-1602579350028-3b6e757e379c?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
    { id: "04", place: "Mount Kenya", tag: "Conquer the great heights", src: "https://images.unsplash.com/photo-1658823201544-c38e58685942?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
];

const headline = [
    "Experience.",
    <>
        Great{" "}
        <span className="font-[family-name:var(--font-serif)] text-[1.03em] font-normal normal-case italic leading-[0.9] text-[#80FF00]">
            safaris.
        </span>
    </>,
];

export function PillButton({
                               children,
                               variant = "solid",
                               href,
                           }: {
    children: React.ReactNode;
    variant?: "solid" | "outline";
    href?: string;
}) {
    const solid = variant === "solid";
    const className = `group inline-flex h-[53px] items-center gap-2 rounded-full px-6 font-[family-name:var(--font-sans)] text-base font-medium tracking-[-0.01em] transition-transform hover:scale-[1.03] ${
        solid
            ? "bg-[#efece4] text-[#0d0d0b]"
            : "border border-[#efece4]/40 text-[#efece4]"
    }`;

    const content = (
        <>
            <span>{children}</span>
            <ArrowUpRightIcon className="size-4 transition-transform group-hover:rotate-45" />
        </>
    );

    return href ? (
        <Link href={href} className={className}>
            {content}
        </Link>
    ) : (
        <button className={className}>{content}</button>
    );
}

export default function Hero() {
    const ref = useRef<HTMLElement>(null);
    const [i, setI] = useState(0);

    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
    const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
    const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
    const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);

    // auto-advance; resets whenever i changes (including manual clicks)
    useEffect(() => {
        const t = setTimeout(() => setI((p) => (p + 1) % slides.length), DURATION);
        return () => clearTimeout(t);
    }, [i]);

    return (
        <section
            ref={ref}
            className={`${display.variable} ${serif.variable} ${sans.variable} ${mono.variable} relative h-[100svh] w-full overflow-hidden bg-[#0d0d0b] text-[#efece4]`}
        >
            {/* backgrounds: crossfade + slow settle */}
            <motion.div style={{ y: bgY, scale: bgScale }} className="absolute inset-0">
                <AnimatePresence>
                    <motion.div
                        key={slides[i].id}
                        className="absolute inset-0"
                        initial={{ opacity: 0, scale: 1.12 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1.6, ease }}
                    >
                        <Image src={slides[i].src} alt={slides[i].place} width={1000} height={1000} priority className="h-full w-full object-cover" />
                    </motion.div>
                </AnimatePresence>
                {/* legibility gradients */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#0d0d0b] via-transparent to-[#0d0d0b]" />
            </motion.div>

            {/* headline + intro */}
            <motion.div
                style={{ y: textY }}
                className="absolute inset-x-0 bottom-[150px] z-10 flex flex-col justify-between gap-8 px-5 min-[810px]:px-8 min-[1100px]:flex-row min-[1100px]:items-end min-[1440px]:px-10"
            >
                <h1 className="font-[family-name:var(--font-display)] text-[clamp(64px,11vw,176px)] font-black uppercase leading-[0.88] tracking-[-0.01em]">
                    {headline.map((line, l) => (
                        <span key={l} className="block overflow-hidden pb-[0.1em] pt-[0.04em]">
                            <motion.span
                                className="block"
                                initial={{ y: "110%" }}
                                animate={{ y: 0 }}
                                transition={{ duration: 1.1, ease, delay: 0.3 + l * 0.15 }}
                            >
                                {line}
                            </motion.span>
                        </span>
                    ))}
                </h1>

                <motion.div
                    className="max-w-sm min-[1100px]:mb-2"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.1, duration: 0.8, ease }}
                >
                    <p className="font-[family-name:var(--font-sans)] text-[17px] leading-[1.5] text-[#efece4]/85">
                        Small-group safaris across savannah, coast and mountain. Sunrise game drives, long days outside, a campfire
                        — twelve guests at most, everything arranged.
                    </p>
                    <div className="mt-6 flex flex-wrap gap-3">
                        <PillButton href="/tours">Explore safaris</PillButton>
                        <PillButton variant="outline">Dates</PillButton>
                    </div>
                </motion.div>
            </motion.div>

            {/* destination strip */}
            <div className="absolute inset-x-0 bottom-0 z-20 grid h-[120px] grid-cols-2 border-t border-[#efece4]/15 bg-[#0d0d0b]/40 backdrop-blur-sm md:grid-cols-4">
                {slides.map((s, n) => {
                    const active = n === i;
                    return (
                        <button
                            key={s.id}
                            onClick={() => setI(n)}
                            className={`relative border-r border-[#efece4]/15 px-5 py-5 text-left transition-opacity duration-500 last:border-r-0 min-[810px]:px-8 min-[1440px]:px-10 ${
                                active ? "opacity-100" : "opacity-50 hover:opacity-80"
                            } ${n > 1 ? "hidden md:block" : ""}`}
                        >
                            <span className="font-[family-name:var(--font-mono)] text-xs font-medium uppercase tracking-[0.04em] text-[#efece4]/60">
                                ({s.id})
                            </span>
                            <span className="mt-1.5 block font-[family-name:var(--font-serif)] text-[26px] leading-[1.1] tracking-[-0.01em]">
                                {s.place}
                            </span>
                            <span className="mt-0.5 block font-[family-name:var(--font-mono)] text-xs font-medium uppercase leading-[1.4] tracking-[0.04em] text-[#efece4]/60">
                                {s.tag}
                            </span>

                            {active && (
                                <motion.span
                                    key={`bar-${i}`}
                                    className="absolute left-0 top-0 h-0.5 bg-[#80FF00]"
                                    initial={{ width: "0%" }}
                                    animate={{ width: "100%" }}
                                    transition={{ duration: DURATION / 1000, ease: "linear" }}
                                />
                            )}
                        </button>
                    );
                })}
            </div>
        </section>
    );
}