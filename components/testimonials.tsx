"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import LineTextReveal from "@/components/line-text-reveal";

type Testimonial = {
    id: number;
    headline: string;
    body: string;
    name: string;
    tour?: string;
    rating: number;
    avatar?: string; // optional photo URL or /public path
};

// PLACEHOLDERS: replace with real guest reviews (and real names) before going live
const testimonials: Testimonial[] = [
    {
        id: 1,
        headline: "Every game drive felt like it was planned just for us.",
        body: "Our guide knew exactly where to find the animals and when to be there. We saw more in three days than we expected in a week.",
        name: "Guest Name",
        tour: "Maasai Mara Classic Safari",
        rating: 5,
    },
    {
        id: 2,
        headline: "Seamless from the first message to the last sunset.",
        body: "Transfers, lodges and activities all ran on time, and nothing felt rushed. We could just enjoy the trip.",
        name: "Guest Name",
        tour: "Diani Beach Escape",
        rating: 5,
    },
    {
        id: 3,
        headline: "The summit sunrise made every hard step worth it.",
        body: "The team paced the climb perfectly and looked after us the whole way up. I'd do it again tomorrow.",
        name: "Guest Name",
        tour: "Mount Kenya Trek",
        rating: 5,
    },
];

const variants = {
    enter: (dir: number) => ({ opacity: 0, x: dir * 40 }),
    center: { opacity: 1, x: 0 },
    exit: (dir: number) => ({ opacity: 0, x: dir * -40 }),
};

const initials = (name: string) =>
    name
        .split(" ")
        .map((n) => n[0])
        .slice(0, 2)
        .join("")
        .toUpperCase();

export default function Testimonials() {
    const [[index, dir], setState] = useState<[number, number]>([0, 1]);
    const t = testimonials[index];

    const go = (d: number) =>
        setState(([i]) => [(i + d + testimonials.length) % testimonials.length, d]);

    return (
        <section className="container mx-auto px-2 py-24">
            <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,2fr)] lg:gap-12">
                {/* left: intro + controls */}
                <div className="flex flex-col justify-between gap-2">
                    <h1 className={'text-base text-neutral-500 font-bold uppercase'}>[Testimonials]</h1>
                    <LineTextReveal
                        className="max-w-xs text-2xl font-medium leading-snug text-neutral-500"
                        text={'Here`s what travellers have to say about their trips. Real moments, real\n' +
                        '                        experiences, real feedback.'}/>

                    <div className="flex gap-3">
                        <button
                            type="button"
                            aria-label="Previous testimonial"
                            onClick={() => go(-1)}
                            className="flex h-14 w-14 items-center justify-center rounded-full bg-neutral-100 transition hover:bg-neutral-200 active:scale-95"
                        >
                            <ArrowLeft size={20} />
                        </button>
                        <button
                            type="button"
                            aria-label="Next testimonial"
                            onClick={() => go(1)}
                            className="flex h-14 w-14 items-center justify-center rounded-full bg-neutral-100 transition hover:bg-neutral-200 active:scale-95"
                        >
                            <ArrowRight size={20} />
                        </button>
                    </div>
                </div>

                {/* middle: quote mark */}
                <span
                    aria-hidden
                    className="hidden select-none text-[9rem] font-black leading-[0.8] text-neutral-200 lg:block"
                >
          ”
        </span>

                {/* right: the testimonial */}
                <div className="min-h-[420px] overflow-hidden" aria-live="polite">
                    <AnimatePresence mode="wait" custom={dir} initial={false}>
                        <motion.div
                            key={t.id}
                            custom={dir}
                            variants={variants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
                            className="flex h-full min-h-[420px] flex-col justify-between gap-10"
                        >
                            <div className="space-y-8">
                                <h3 className="text-balance text-[clamp(32px,5vw,72px)] font-bold leading-[1.02] tracking-tighter text-neutral-900">
                                    {t.headline}
                                </h3>
                                <p className="max-w-xl text-lg text-neutral-500">{t.body}</p>
                            </div>

                            <div className="flex items-center gap-4">
                                {t.avatar ? (
                                    <Image
                                        src={t.avatar}
                                        alt={t.name}
                                        width={56}
                                        height={56}
                                        className="h-14 w-14 rounded-full object-cover grayscale"
                                    />
                                ) : (
                                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-neutral-800 text-sm font-semibold text-white">
                    {initials(t.name)}
                  </span>
                                )}

                                <div className="space-y-1">
                                    <div className="flex items-center gap-2 text-xs font-semibold text-neutral-900">
                                        <span>{t.rating.toFixed(1)} / 5</span>
                                        <span className="flex gap-0.5" aria-label={`${t.rating} out of 5 stars`}>
                      {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                              key={i}
                              size={13}
                              className={i < Math.round(t.rating) ? "fill-current" : "text-neutral-300"}
                          />
                      ))}
                    </span>
                                    </div>
                                    <p className="text-xs text-neutral-500">
                                        {t.name}
                                        {t.tour ? ` · ${t.tour}` : ""}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
}