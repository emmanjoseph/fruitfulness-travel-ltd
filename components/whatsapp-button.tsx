"use client";

import { useEffect } from "react";
import {
    animate,
    motion,
    useMotionValue,
    useReducedMotion,
    useScroll,
    useSpring,
    useTransform,
    useVelocity,
} from "motion/react";

const PHONE = "254769322991"; // confirm this is your WhatsApp number
const MESSAGE = "Hello! I'd like to make an enquiry.";

// hand-drawn beak on a 64x64 grid; both halves pivot around the hinge on the left
const UPPER = "M6 30 C6 18 18 10 32 10 C46 10 58 20 60 36 C52 30 40 28 28 29 C20 29.5 12 30 6 30 Z";
const LOWER = "M8 36 C20 34.5 34 34 46 37 C44 48 34 54 22 52 C12 50 8 44 8 36 Z";
const HINGE = "8px 33px";

const CHIRP = [0, 16, 2, 16, 0];

export function WhatsAppButton() {
    const reduce = useReducedMotion();

    // scroll speed -> springy value (low damping = it overshoots and wobbles back)
    const { scrollY } = useScroll();
    const velocity = useVelocity(scrollY);
    const wobble = useSpring(velocity, { stiffness: 220, damping: 9, mass: 0.6 });

    // whole beak: tips forward when scrolling down, back when scrolling up
    const tilt = useTransform(wobble, [-3000, 0, 3000], [-18, 0, 26], { clamp: true });
    const y = useTransform(wobble, [-3000, 0, 3000], [8, 0, -8], { clamp: true });

    // mouth: opens with scroll speed, or with a chirp
    const chirp = useMotionValue(0);
    const scrollOpen = useTransform(wobble, (v) => Math.min(Math.abs(v) / 2500, 1) * 16);
    const open = useTransform([scrollOpen, chirp], (v: number[]) => Math.max(v[0], v[1]));
    const upperRotate = useTransform(open, (o) => -o * 0.35);

    const doChirp = () => animate(chirp, CHIRP, { duration: 0.7, ease: "easeInOut" });

    useEffect(() => {
        if (reduce) return;
        const id = setInterval(() => {
            animate(chirp, CHIRP, { duration: 0.7, ease: "easeInOut" });
        }, 6000);
        return () => clearInterval(id);
    }, [reduce, chirp]);

    return (
        <motion.div
            style={reduce ? undefined : { rotate: tilt, y, transformOrigin: "90% 90%" }}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 14, delay: 1 }}
            className="fixed bottom-6 right-6 z-50"
        >
            <motion.a
                href={`https://wa.me/${PHONE}?text=${encodeURIComponent(MESSAGE)}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with us on WhatsApp"
                onHoverStart={reduce ? undefined : doChirp}
                whileTap={{ scale: 0.9 }}
                className="group relative block size-[76px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff3d17]"
            >
                <svg
                    viewBox="0 0 64 64"
                    aria-hidden
                    className="size-full overflow-visible drop-shadow-[0_8px_16px_rgba(255,61,23,0.35)]"
                >
                    {/* upper beak + nostril */}
                    <motion.g style={{ rotate: reduce ? 0 : upperRotate, transformOrigin: HINGE }}>
                        <path d={UPPER} fill="#ff3d17" />
                        <circle cx="38" cy="19" r="2" fill="#0d0d0b" />
                    </motion.g>

                    {/* lower beak */}
                    <motion.path
                        d={LOWER}
                        fill="#d9300f"
                        style={{ rotate: reduce ? 0 : open, transformOrigin: HINGE }}
                    />
                </svg>

                {/* WhatsApp-green dot so people still recognise it */}
                <span className="absolute right-1 top-1 size-3.5 rounded-full border-2 border-[#0d0d0b] bg-[#25D366]" />

                {/* label on hover (desktop) */}
                <span className="pointer-events-none absolute right-full top-1/2 mr-3 -translate-y-1/2 whitespace-nowrap rounded-full bg-[#efece4] px-4 py-2 font-[family-name:var(--font-mono)] text-xs font-medium uppercase tracking-[0.04em] text-[#0d0d0b] opacity-0 transition-opacity duration-200 group-hover:opacity-100 max-md:hidden">
                    Chat on WhatsApp
                </span>
            </motion.a>
        </motion.div>
    );
}