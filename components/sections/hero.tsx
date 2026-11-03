"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { ArrowUpRightIcon } from "lucide-react";

const ease = [0.76, 0, 0.24, 1] as const;
const DURATION = 6000;

const slides = [
    { id: "01", place: "Maasai Mara", tag: "The Big 5", src: "https://images.unsplash.com/photo-1702779686123-d9ef14bc580d?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
    { id: "02", place: "Amboseli", tag: "Elephants & Kilimanjaro", src: "https://plus.unsplash.com/premium_photo-1661811791855-532fdea19159?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
    { id: "03", place: "Diani", tag: "Beach & Bush", src: "https://plus.unsplash.com/premium_photo-1675039871449-62f86fb78a70?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
    { id: "04", place: "Mount Kenya", tag: "Conquer the great heights", src: "https://images.unsplash.com/photo-1658823201544-c38e58685942?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
];

const headline = ["Experience.", "Great Safaris."];

export function PillButton({ children, variant = "solid" }: { children: React.ReactNode; variant?: "solid" | "outline" }) {
    const solid = variant === "solid";
    return (
        <button
            className={`group flex items-center gap-3 rounded-full py-1.5 pl-5 pr-1.5 text-sm font-medium transition-transform hover:scale-[1.03] ${
                solid ? "bg-[#f2eee7] text-neutral-900" : "border border-white/40 text-white"
            }`}
        >
            <span>{children}</span>
            <span
                className={`grid size-8 place-items-center rounded-full ${
                    solid ? "bg-neutral-900 text-white" : "bg-[#f2eee7] text-neutral-900"
                }`}
            >
        <ArrowUpRightIcon className="size-3.5 transition-transform group-hover:rotate-45" />
      </span>
        </button>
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

    const next = slides[(i + 1) % slides.length];

    return (
        <section ref={ref} className="relative h-[100svh] w-full overflow-hidden bg-[#111513] text-[#f2eee7]">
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
                        <Image src={slides[i].src} alt={slides[i].place} width={1000} height={1000} priority className="w-full h-full object-cover" />
                    </motion.div>
                </AnimatePresence>
                {/* legibility gradients */}
                <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
            </motion.div>


            {/* headline + intro */}
            <motion.div style={{ y: textY }} className="absolute inset-x-0 bottom-[150px] z-10 flex flex-col justify-between gap-8 px-6 md:flex-row md:items-end md:px-14">
                <h1 className="text-[clamp(3.5rem,11vw,10rem)] font-semibold leading-[0.9] tracking-[-0.06em]">
                    {headline.map((line, l) => (
                        <span key={l} className="block overflow-hidden pb-[0.08em]">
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
                    className="max-w-sm md:mb-2"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.1, duration: 0.8, ease }}
                >
                    <p className="text-lg leading-snug text-white/90">
                        Small-group safaris across savannah, coast and mountain. Sunrise game drives, long days outside, a campfire
                        — twelve guests at most, everything arranged.
                    </p>
                    <div className="mt-6 flex gap-3">
                        <PillButton>Explore safaris</PillButton>
                        <PillButton variant="outline">Dates</PillButton>
                    </div>
                </motion.div>
            </motion.div>

            {/* destination strip */}
            <div className="absolute inset-x-0 bottom-0 z-20 grid h-[120px] grid-cols-2 border-t border-white/15 bg-black/30 backdrop-blur-sm md:grid-cols-4">
                {slides.map((s, n) => {
                    const active = n === i;
                    return (
                        <button
                            key={s.id}
                            onClick={() => setI(n)}
                            className={`relative border-r border-white/15 px-6 py-5 text-left transition-opacity duration-500 last:border-r-0 md:px-14 md:first:px-6 ${
                                active ? "opacity-100" : "opacity-50 hover:opacity-80"
                            } ${n > 1 ? "hidden md:block" : ""}`}
                        >
                            <span className="font-mono text-xs text-white/60">{s.id}</span>
                            <span className="mt-2 block text-xl font-medium tracking-tight">{s.place}</span>
                            <span className="block text-sm text-white/70">{s.tag}</span>

                            {active && (
                                <motion.span
                                    key={`bar-${i}`}
                                    className="absolute left-0 top-0 h-px bg-[#f2eee7]"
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