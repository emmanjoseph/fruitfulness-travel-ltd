"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { cn } from "@/lib/utils";

const DEFAULT_TEXT =
    "Animation should never make you wait. It should reveal the next idea at exactly the moment you are ready to read it.";

function Word({ word, progress, range }: {
    word: string;
    progress: MotionValue<number>;
    range: [number, number];
}) {
    const opacity = useTransform(progress, range, [0.15, 1]);
    return <motion.span style={{ opacity }}>{word} </motion.span>;
}

export default function ScrollWordReveal({
                                             text = DEFAULT_TEXT,
                                             className,
                                         }: {
    text?: string;
    className?: string;
}) {
    const ref = useRef<HTMLParagraphElement>(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start 0.9", "start 0.3"], // starts near the bottom, finishes before the middle
    });

    const words = text.split(" ");

    return (
        <p
            ref={ref}
            aria-label={text}
            className={cn(
                "text-balance text-[clamp(36px,5.4vw,56px)] font-semibold leading-[1.08] tracking-[-0.045em]",
                className
            )}
        >
            {words.map((word, i) => {
                const start = (i / words.length) * 0.8;
                return (
                    <Word
                        key={i}
                        word={word}
                        progress={scrollYProgress}
                        range={[start, start + 0.2]}
                    />
                );
            })}
        </p>
    );
}