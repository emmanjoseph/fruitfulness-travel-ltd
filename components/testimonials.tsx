"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import { display, serif, sans, mono } from "@/lib/fonts";

type Testimonial = {
    id: number;
    headline: string;
    body: string;
    name: string;
    tour?: string;
    rating: number;
    avatar?: string; // optional photo URL or /public path
    source?: {
        name?: string;
        url?: string;
    };
};


const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

const variants = {
    enter: (dir: number) => ({ opacity: 0, x: dir * 48 }),
    center: { opacity: 1, x: 0 },
    exit: (dir: number) => ({ opacity: 0, x: dir * -48 }),
};

const initials = (name: string) =>
    name
        .split(" ")
        .map((n) => n[0])
        .slice(0, 2)
        .join("")
        .toUpperCase();

const pad = (n: number) => String(n).padStart(2, "0");

export default function Testimonials() {
    const [[index, dir], setState] = useState<[number, number]>([0, 1]);
    const t = testimonials[index];
    const total = testimonials.length;

    const go = (d: number) =>
        setState(([i]) => [(i + d + total) % total, d]);

    const select = (i: number) =>
        setState(([current]) => [i, i >= current ? 1 : -1]);

    return (
        <section
            className={`${display.variable} ${serif.variable} ${sans.variable} ${mono.variable} bg-[#0d0d0b] text-[#efece4]`}
        >
            <div className="mx-auto flex container flex-col gap-7 px-2 pb-16 pt-14 min-[810px]:gap-10 min-[810px]:px-2 min-[810px]:pb-[90px] min-[810px]:pt-[72px] min-[1440px]:gap-14 min-[1440px]:px-2 min-[1440px]:pb-[120px] min-[1440px]:pt-[90px]">
                {/* Label */}
                <p className="font-[family-name:var(--font-mono)] text-xs font-medium uppercase leading-[1.4] tracking-[0.04em] text-[#efece4]/60">
                    (06) — Guest notes
                </p>

                {/* Header: title + count, controls */}
                <div className="flex items-end justify-between gap-6">
                    <div className="flex items-start gap-2.5">
                        <h2 className="font-[family-name:var(--font-display)] text-[46px] font-black uppercase leading-[0.95] tracking-[-0.01em] min-[810px]:text-[82px] min-[810px]:leading-[0.9] min-[1440px]:text-[132px] min-[1440px]:leading-[0.88]">
                            Kind words
                        </h2>
                        <span
                            aria-hidden
                            className="font-[family-name:var(--font-serif)] text-[28px] italic leading-none text-[#ff3d17] min-[810px]:text-[44px] min-[1440px]:text-[72px]"
                        >
                            {pad(total)}
                        </span>
                    </div>

                    <div className="flex items-center gap-3">
                        <button
                            type="button"
                            aria-label="Previous testimonial"
                            onClick={() => go(-1)}
                            className="flex size-[53px] items-center justify-center rounded-full border border-[#efece4]/30 text-[#efece4] transition-colors hover:border-[#efece4] active:scale-95"
                        >
                            <ArrowLeft size={20} />
                        </button>
                        <button
                            type="button"
                            aria-label="Next testimonial"
                            onClick={() => go(1)}
                            className="flex size-[53px] items-center justify-center rounded-full bg-[#efece4] text-[#0d0d0b] transition-colors hover:bg-white active:scale-95"
                        >
                            <ArrowRight size={20} />
                        </button>
                    </div>
                </div>

                {/* Body: index list + quote */}
                <div className="grid gap-12 min-[810px]:grid-cols-[4fr_8fr] min-[810px]:gap-10 min-[1440px]:gap-24">
                    {/* Index list */}
                    <div
                        role="tablist"
                        aria-label="Testimonials"
                        className="order-2 flex flex-col border-b border-[#efece4]/15 min-[810px]:order-1 min-[810px]:self-start"
                    >
                        {testimonials.map((item, i) => {
                            const active = i === index;
                            return (
                                <button
                                    key={item.id}
                                    type="button"
                                    role="tab"
                                    aria-selected={active}
                                    onClick={() => select(i)}
                                    className="group flex items-baseline gap-4 border-t border-[#efece4]/15 py-5 text-left"
                                >
                                    <span
                                        className={`w-6 shrink-0 font-[family-name:var(--font-mono)] text-xs font-medium tracking-[0.04em] transition-colors ${
                                            active ? "text-[#ff3d17]" : "text-[#efece4]/50"
                                        }`}
                                    >
                                        {pad(i + 1)}
                                    </span>
                                    <span
                                        className={`font-[family-name:var(--font-serif)] text-[26px] leading-[1.1] tracking-[-0.01em] transition-colors ${
                                            active
                                                ? "text-[#efece4]"
                                                : "text-[#efece4]/40 group-hover:text-[#efece4]/70"
                                        }`}
                                    >
                                        {item.tour ?? item.name}
                                    </span>
                                </button>
                            );
                        })}
                    </div>

                    {/* Quote */}
                    <div
                        className="order-1 min-h-[440px] overflow-hidden min-[810px]:order-2 min-[810px]:min-h-[520px]"
                        aria-live="polite"
                    >
                        <AnimatePresence mode="wait" custom={dir} initial={false}>
                            <motion.div
                                key={t.id}
                                custom={dir}
                                variants={variants}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                transition={{ duration: 0.5, ease }}
                                className="flex h-full min-h-[440px] flex-col justify-between gap-10 min-[810px]:min-h-[520px]"
                            >
                                <div className="flex flex-col gap-8">
                                    <span
                                        aria-hidden
                                        className="font-[family-name:var(--font-serif)] text-[96px] leading-[0.6] text-[#ff3d17] min-[810px]:text-[140px]"
                                    >
                                        “
                                    </span>

                                    <blockquote className="text-balance font-[family-name:var(--font-serif)] text-[32px] leading-[1.08] tracking-[-0.02em] min-[810px]:text-[52px] min-[1440px]:text-[72px] min-[1440px]:leading-[1.04]">
                                        {t.headline}
                                    </blockquote>

                                    <p className="max-w-[52ch] font-[family-name:var(--font-sans)] text-[17px] leading-[1.5] text-[#efece4]/70">
                                        {t.body}
                                    </p>
                                </div>

                                {/* Guest */}
                                <div className="flex items-center gap-4">
                                    {t.avatar ? (
                                        <Image
                                            src={t.avatar}
                                            alt={t.name}
                                            width={56}
                                            height={56}
                                            className="size-14 rounded-full object-cover grayscale"
                                        />
                                    ) : (
                                        <span className="flex size-14 items-center justify-center rounded-full bg-[#efece4] font-[family-name:var(--font-display)] text-xl font-black uppercase tracking-[0.02em] text-[#0d0d0b]">
                                            {initials(t.name)}
                                        </span>
                                    )}

                                    <div className="flex flex-col gap-1.5">
                                        <p className="font-[family-name:var(--font-sans)] text-base font-medium leading-[1.3] tracking-[-0.01em]">
                                            {t.name}
                                        </p>
                                        <div className="flex items-center gap-3 font-[family-name:var(--font-mono)] text-xs font-medium uppercase leading-[1.4] tracking-[0.04em] text-[#efece4]/60">
                                            <span
                                                className="flex gap-0.5 text-[#ff3d17]"
                                                aria-label={`${t.rating} out of 5 stars`}
                                            >
                                                {Array.from({ length: 5 }).map((_, i) => (
                                                    <Star
                                                        key={i}
                                                        size={12}
                                                        className={
                                                            i < Math.round(t.rating)
                                                                ? "fill-current"
                                                                : "text-[#efece4]/25"
                                                        }
                                                    />
                                                ))}
                                            </span>
                                            <span>{t.rating.toFixed(1)} / 5</span>
                                            {t.tour && <span>— {t.tour}</span>}
                                        </div>
                                    </div>

                                    {t.source && <span className="">— {t.source.name}</span>}
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    );
}

// PLACEHOLDERS: replace with real guest reviews (and real names) before going live
const testimonials: Testimonial[] = [
    {
        id: 1,
        headline: "Every game drive felt like it was planned just for us.",
        body: "I had an absolutely incredible experience with this travel tour company! From the very beginning, their team was professional, responsive, and genuinely passionate about creating unforgettable journeys. Every detail of the trip was thoughtfully planned, from the seamless transportation to the carefully selected accommodations and well-organized activities.",
        name: "Ferdinand Muthui",
        tour: "Maasai Mara Classic Safari",
        rating: 5,
        source:{
            name: "Google",
            url:"https://www.safaribookings.com/p7831"
        }
    },
    {
        id: 2,
        headline: "Fruitfulness Travel delivers the absolute best service experience a tourist could wish for",
        body: "I recently booked a week-long regional discovery tour with Fruitfulness Travel, and the experience was truly exceptional from start to finish. The communication through out the process was flawless and my initial enquiries were answered clearly and promptly. Their services are unmatched. Everything about the tour was seemlessly organized . About the tour itself , the experience was amazing , immersive and memorable ",
        name: "Emmanuel Mulwa",
        tour: "Lake Naivasha Day Trip",
        rating: 5,
        source:{
            name: "Safari bookings",
            url:"https://www.safaribookings.com/p7831"
        }

    },
    {
        id: 3,
        headline: "Very professional and willing to give it all..",
        body: "The driver guide was on time and very helpfull for us to a ticket and did the best for us to have a good view of the animal.",
        name: "Jonathan Muthama",
        tour: "Nairobi National Park",
        rating: 5,
        source:{
            name: "Safari bookings",
            url:"https://www.safaribookings.com/p7831"
        }
    },
    {
        id: 4,
        headline: "The services provided were top notch",
        body: "They truly live up to their name by providing a fruitful and enriching tour. The team is knowledgeable, friendly, and clearly passionate about what they do. I’ll definitely be booking with them again.",
        name: "Felix Oginga",
        tour: "Amboseli National Park private safari",
        rating: 5,
        source:{
            name: "Safari bookings",
            url:"https://www.safaribookings.com/p7831"
        }
    },

];