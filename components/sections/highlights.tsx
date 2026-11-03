"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
    AnimatePresence,
    animate,
    motion,
    useMotionValue,
    useReducedMotion,
    useTransform,
} from "framer-motion";
import { Pause, Play } from "lucide-react";
import ScrollWordReveal from "@/components/ui/scroll-reveal";

const highlights = [
    {
        title: "Discover the wild beauty of East Africa.",
        subtitle: "Maasai Mara, Kenya",
        image: "https://images.unsplash.com/photo-1511283878565-0833bf39de9d?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    },
    {
        title: "Experience the magic of the African wilderness.",
        subtitle: "Amboseli, Kenya",
        image: "https://images.unsplash.com/photo-1631646109206-4b5616964f84?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    },
    {
        title: "Explore landscapes beyond imagination.",
        subtitle: "Ngorongoro, Tanzania",
        image: "https://plus.unsplash.com/premium_photo-1697729506473-f0f7e3a5407c?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    },
    {
        title: "Escape to a paradise along the coast.",
        subtitle: "Diani Beach, Kenya",
        image: "https://images.unsplash.com/photo-1758040216495-5bbaefe6e4c6?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    },
    {
        title: "Find your next unforgettable adventure.",
        subtitle: "Nairobi, Kenya",
        image: "https://images.unsplash.com/photo-1611348524140-53c9a25263d6?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    },
];

const slideDuration = 5000;
const smooth = [0.22, 1, 0.36, 1] as const;

export default function TravelHighlights() {
    const [active, setActive] = useState(0);
    const [playing, setPlaying] = useState(true);
    const reduceMotion = useReducedMotion();

    // 0 -> 1 progress of the current slide, drives the bar fill
    const progress = useMotionValue(0);
    const fillWidth = useTransform(progress, (v) => `${v * 100}%`);

    useEffect(() => {
        if (!playing || reduceMotion) return;

        // resume from wherever the bar was paused
        const remaining = slideDuration * (1 - progress.get());

        const controls = animate(progress, 1, {
            duration: remaining / 1000,
            ease: "linear",
            onComplete: () => {
                progress.set(0);
                setActive((current) => (current + 1) % highlights.length);
            },
        });

        return () => controls.stop();
    }, [active, playing, reduceMotion, progress]);

    const getIndex = (offset: number) =>
        (active + offset + highlights.length) % highlights.length;

    const goTo = (index: number) => {
        progress.set(0);
        setActive(index);
    };

    return (
        <section className="overflow-hidden bg-black py-28 text-white">
            <div className="mx-auto mb-10 container px-2 space-y-9">
                <h2 className="text-2xl font-semibold tracking-tight sm:text-4xl">
                    Get the highlights.
                </h2>

                <ScrollWordReveal
                    className={'text-xl max-w-[56ch] font-medium'}
                    text={'Africa is vast, vibrant, and full of contrast. ' +
                        'From golden savannas and ancient deserts to lively cities, rainforest trails, and turquoise coastlines, ' +
                        'every journey reveals something different. It is a place of deep culture, warm hospitality, unforgettable wildlife, ' +
                        'and stories that stay with you long after you leave.'}/>
            </div>

            <div className="relative">
                {/* Carousel */}
                <div className="flex items-center justify-center gap-5 px-5">
                    <AnimatePresence initial={false} mode="popLayout">
                        {[-1, 0, 1].map((offset) => {
                            const index = getIndex(offset);
                            const item = highlights[index];
                            const isActive = offset === 0;

                            return (
                                <motion.article
                                    // stable key per slide, so the same card
                                    // animates from small -> big instead of remounting
                                    key={index}
                                    layout="position"
                                    initial={{ opacity: 0, x: 120 }}
                                    animate={{
                                        x: 0,
                                        width: isActive ? "min(75vw, 1240px)" : "16vw",
                                        height: "min(40vw, 670px)",
                                        opacity: isActive ? 1 : 0.65,
                                        scale: isActive ? 1 : 0.96,
                                    }}
                                    exit={{ opacity: 0, x: -120 }}
                                    transition={{ duration: 0.8, ease: smooth }}
                                    className="relative hidden shrink-0 overflow-hidden rounded-[35px] sm:block"
                                >
                                    <Image
                                        src={item.image}
                                        alt={item.subtitle}
                                        fill
                                        priority={isActive}
                                        sizes="75vw"
                                        className="object-cover"
                                    />

                                    <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black/30" />

                                    {isActive && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ duration: 0.5, delay: 0.3 }}
                                            className="absolute left-8 top-8 max-w-xl sm:left-12 sm:top-12"
                                        >
                                            <p className="mb-3 text-sm font-medium text-white">
                                                {item.subtitle}
                                            </p>

                                            <h3 className="text-2xl font-semibold leading-tight tracking-tight text-white sm:text-3xl">
                                                {item.title}
                                            </h3>
                                        </motion.div>
                                    )}
                                </motion.article>
                            );
                        })}
                    </AnimatePresence>

                    {/* Mobile card */}
                    <div className="relative w-full overflow-hidden rounded-3xl sm:hidden">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={active}
                                initial={{ opacity: 0, x: 60 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -60 }}
                                transition={{ duration: 0.6, ease: smooth }}
                                className="relative aspect-[4/5] w-full"
                            >
                                <Image
                                    src={highlights[active].image}
                                    alt={highlights[active].subtitle}
                                    fill
                                    priority
                                    sizes="100vw"
                                    className="object-cover"
                                />

                                <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/50" />

                                <div className="absolute left-6 top-6">
                                    <p className="mb-2 text-sm text-white/70">
                                        {highlights[active].subtitle}
                                    </p>

                                    <h3 className="max-w-sm text-2xl font-semibold">
                                        {highlights[active].title}
                                    </h3>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>

            {/* Controls */}
            <div className="mt-6 flex items-center justify-center gap-4">
                <div className="flex items-center gap-2 rounded-full bg-white/5 px-5 py-4">
                    {highlights.map((item, index) => {
                        const isCurrent = active === index;

                        return (
                            <motion.button
                                key={item.subtitle}
                                onClick={() => goTo(index)}
                                aria-label={`Go to slide ${index + 1}`}
                                aria-current={isCurrent}
                                initial={false}
                                animate={{ width: isCurrent ? 48 : 8 }}
                                transition={{ duration: 0.5, ease: smooth }}
                                className="relative h-2 overflow-hidden rounded-full bg-white/30 transition-colors hover:bg-white/50"
                            >
                                {isCurrent && (
                                    <motion.span
                                        style={{ width: reduceMotion ? "100%" : fillWidth }}
                                        className="absolute inset-y-0 left-0 rounded-full bg-white"
                                    />
                                )}
                            </motion.button>
                        );
                    })}
                </div>

                <button
                    onClick={() => setPlaying((current) => !current)}
                    aria-label={playing ? "Pause slideshow" : "Play slideshow"}
                    className="flex size-14 items-center justify-center rounded-full bg-white/5 transition-colors hover:bg-white/10"
                >
                    {playing ? (
                        <Pause className="size-5 fill-white" />
                    ) : (
                        <Play className="size-5 fill-white" />
                    )}
                </button>
            </div>
        </section>
    );
}