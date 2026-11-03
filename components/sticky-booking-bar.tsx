"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";

export default function StickyBookingBar({
                                             name,
                                             price,
                                             href,
                                         }: {
    name: string;
    price: string;
    href: string;
}) {
    const { scrollY } = useScroll();
    const [show, setShow] = useState(false);
    useMotionValueEvent(scrollY, "change", (v) => setShow(v > window.innerHeight * 0.8));

    return (
        <AnimatePresence>
            {show && (
                <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 100, opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
                    className="fixed inset-x-0 bottom-4 z-40 mx-auto flex w-[min(42rem,calc(100%-2rem))] items-center justify-between gap-4 rounded-full bg-neutral-900/95 py-2 pl-6 pr-2 text-white shadow-xl backdrop-blur"
                >
                    <div className="min-w-0">
                        <p className="truncate text-sm font-semibold">{name}</p>
                        <p className="text-xs text-white/60">From {price} per person</p>
                    </div>
                    <Link
                        href={href}
                        className="flex shrink-0 items-center gap-1 rounded-full bg-white px-5 py-3 text-sm font-semibold text-black transition hover:scale-105 active:scale-95"
                    >
                        Enquire <ArrowUpRight size={16} />
                    </Link>
                </motion.div>
            )}
        </AnimatePresence>
    );
}