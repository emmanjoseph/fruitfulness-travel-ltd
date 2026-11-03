"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion } from "motion/react";
import { ArrowUpRight, Dices } from "lucide-react";

type RouletteTour = { slug: string; name: string; price: number; duration?: string };

const ROW = 68; // px, height of one row
const LAPS = 3; // full passes through the list before landing

export default function TourRoulette({ tours }: { tours: RouletteTour[] }) {
    const reduce = useReducedMotion();
    const len = tours.length;
    const y = useMotionValue(0); // 0 = tour 0 in the middle row, last tour above it
    const [picked, setPicked] = useState<RouletteTour | null>(null);
    const [spinning, setSpinning] = useState(false);
    const [spun, setSpun] = useState(false);

    // strip index i shows tour (i - 1) mod len, so there's always a row above the middle one
    const strip = Array.from(
        { length: (LAPS + 1) * len + 2 },
        (_, i) => tours[(i - 1 + len) % len]
    );

    const spin = async () => {
        if (spinning) return;
        setSpinning(true);
        setSpun(true);
        setPicked(null);

        const r = Math.floor(Math.random() * len);

        if (reduce) {
            y.set(-r * ROW);
        } else {
            await animate(y, -(LAPS * len + r) * ROW, {
                duration: 2.6,
                ease: [0.12, 0.8, 0.2, 1], // fast start, long slow stop
            });
            y.set(-r * ROW); // snap to the same tour on the first lap so the next spin has room to travel
        }

        navigator.vibrate?.(25);
        setPicked(tours[r]);
        setSpinning(false);
    };

    return (
        <div className="relative z-10 flex w-full max-w-2xl flex-col items-center space-y-6 text-center">
            {/* slot window: 3 rows tall, faded top and bottom */}
            <div
                aria-hidden="true"
                className="w-full overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_30%,black_70%,transparent)]"
                style={{ height: ROW * 3 }}
            >
                <motion.div style={{ y }}>
                    {strip.map((t, i) => (
                        <div
                            key={i}
                            className="flex items-center justify-center px-4 text-[clamp(22px,4vw,44px)] font-bold leading-none tracking-tighter"
                            style={{ height: ROW }}
                        >
                            <span className="truncate">{t.name}</span>
                        </div>
                    ))}
                </motion.div>
            </div>

            <div className="flex flex-col items-center gap-4">
                <button
                    type="button"
                    onClick={spin}
                    disabled={spinning}
                    className="flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:scale-105 active:scale-95 disabled:opacity-60"
                >
                    <Dices size={18} />
                    {spun ? "Spin again" : "Surprise me"}
                </button>

                <div aria-live="polite" className="min-h-6">
                    <AnimatePresence mode="wait">
                        {picked && (
                            <motion.div
                                key={picked.slug}
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm"
                            >
                <span className="text-white/70">
                  {picked.duration ? `${picked.duration} · ` : ""}From ${picked.price.toLocaleString("en-US")}
                </span>
                                <Link
                                    href={`/tours/${picked.slug}`}
                                    className="flex items-center gap-1 font-semibold underline underline-offset-4"
                                >
                                    View itinerary <ArrowUpRight size={16} />
                                </Link>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}