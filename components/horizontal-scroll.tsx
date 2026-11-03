"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";

export type Highlight = {
    id: number;
    title: string;
    description: string;
    img: string;
};

export default function HorizontalScroll({ items }: { items: Highlight[] }) {
    const sectionRef = useRef<HTMLElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);
    const [distance, setDistance] = useState(0); // how far the track must travel sideways

    useEffect(() => {
        const measure = () => {
            const track = trackRef.current;
            if (track) setDistance(Math.max(0, track.scrollWidth - window.innerWidth));
        };
        measure();
        const ro = new ResizeObserver(measure);
        if (trackRef.current) ro.observe(trackRef.current);
        window.addEventListener("resize", measure);
        return () => {
            ro.disconnect();
            window.removeEventListener("resize", measure);
        };
    }, [items]);

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start start", "end end"],
    });
    const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);

    return (
        // section height = one screen + the sideways distance, so vertical scroll maps 1:1 to horizontal travel
        <section
            ref={sectionRef}
            style={{ height: `calc(100vh + ${distance}px)` }}
            className="relative"
        >
            <div className="sticky top-0 flex h-screen flex-col justify-center gap-2 overflow-hidden">
                <motion.div
                    ref={trackRef}
                    style={{ x }}
                    className="flex w-max gap-6 px-6 will-change-transform md:px-10"
                >
                    {items.map((item, i) => (
                        <article
                            key={item.id}
                            className="relative h-[50vh] w-[80vw] shrink-0 overflow-hidden rounded-[32px] md:w-[34vw] lg:w-[24vw]"
                        >
                            <Image
                                src={item.img}
                                alt={item.title}
                                fill
                                sizes="(min-width: 1024px) 34vw, (min-width: 768px) 44vw, 80vw"
                                className="object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />
                            <div className="absolute inset-x-0 bottom-0 space-y-2 p-6 text-white">
                <span className="text-xs font-semibold tabular-nums opacity-70">
                  {String(i + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
                </span>
                                <h3 className="text-2xl font-semibold md:text-xl">{item.title}</h3>
                                <p className="max-w-md text-sm text-white/80">{item.description}</p>
                            </div>
                        </article>
                    ))}
                </motion.div>

            </div>
        </section>
    );
}