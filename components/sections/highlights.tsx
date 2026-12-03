"use client";

import Image from "next/image";
import Link from "next/link";
import {
    Big_Shoulders,
    Geist,
    Geist_Mono,
    Instrument_Serif,
} from "next/font/google";

// If your Next version doesn't export `Big_Shoulders`, use `Big_Shoulders_Display`.
const display = Big_Shoulders({ subsets: ["latin"], weight: "900", variable: "--font-display" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: "italic", variable: "--font-serif" });
const sans = Geist({ subsets: ["latin"], variable: "--font-sans" });
const mono = Geist_Mono({ subsets: ["latin"], weight: "500", variable: "--font-mono" });

const pills = {
    mara: "https://images.unsplash.com/photo-1511283878565-0833bf39de9d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    amboseli: "https://images.unsplash.com/photo-1631646109206-4b5616964f84?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    diani: "https://images.unsplash.com/photo-1758040216495-5bbaefe6e4c6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
};

function Pill({ src, className }: { src: string; className: string }) {
    return (
        <span
            aria-hidden
            className={`relative inline-block shrink-0 overflow-hidden rounded-full ${className}`}
        >
            <Image src={src} alt="" fill sizes="210px" className="object-cover" />
        </span>
    );
}

const line =
    "flex flex-wrap items-center gap-x-3 gap-y-0.5 min-[810px]:gap-x-4 min-[1440px]:gap-x-5";

export default function TravelIntro() {
    return (
        <section
            className={`${display.variable} ${serif.variable} ${sans.variable} ${mono.variable} bg-[#0D0D0B] text-[#efece4]`}
        >
            <div className="mx-auto flex container flex-col gap-7 px-2 pb-16 pt-14 min-[810px]:gap-9 min-[810px]:px-2 min-[810px]:pb-[90px] min-[810px]:pt-[72px] min-[1440px]:gap-12  min-[1440px]:pb-[110px] min-[1440px]:pt-[90px]">
                {/* Label row */}
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 font-[family-name:var(--font-mono)] text-xs font-medium uppercase leading-[1.4] tracking-[0.04em] text-[#efece4]/60">
                    <p>(01) — Intro</p>
                    <p>Nairobi · Safaris across East Africa</p>
                </div>

                <div className="flex flex-col gap-1 font-[family-name:var(--font-display)] text-[46px] font-black uppercase leading-[0.95] tracking-[-0.01em] min-[810px]:gap-1.5 min-[810px]:text-[82px] min-[810px]:leading-[0.9] min-[1440px]:gap-1 min-[1440px]:text-[132px] min-[1440px]:leading-[0.88]">
                    <h2 className="sr-only">We craft safaris that refuse to stand still.</h2>

                    <span aria-hidden className={line}>
        <span>We craft</span>
        <Pill
            src={pills.mara}
            className="h-10 w-[90px] min-[810px]:h-[60px] min-[810px]:w-[130px] min-[1440px]:h-[92px] min-[1440px]:w-[210px]"
        />
        <span>safaris</span>
    </span>

                    <span aria-hidden className={line}>
        <span>that</span>
        <span className="font-[family-name:var(--font-serif)] text-[48px] font-normal normal-case italic leading-[0.95] text-[#80FF00] underline decoration-[0.04em] underline-offset-[0.08em] min-[810px]:text-[86px] min-[810px]:leading-[0.92] min-[1440px]:text-[136px] min-[1440px]:leading-[0.9]">
            refuse
        </span>
        <Pill
            src={pills.amboseli}
            className="h-10 w-[90px] min-[810px]:h-[60px] min-[810px]:w-[120px] min-[1440px]:h-[92px] min-[1440px]:w-[180px]"
        />
        <span>to stand</span>
    </span>

                    {/* Third row: "still." on the left, paragraph on the right (no absolute positioning) */}
                    <div className="flex flex-col gap-20 min-[1440px]:flex-row min-[1440px]:items-end min-[1440px]:justify-between min-[1440px]:gap-10">
        <span aria-hidden className={line}>
            <span>still.</span>
            <Pill
                src={pills.diani}
                className="h-10 w-[60px] min-[810px]:h-[60px] min-[810px]:w-[90px] min-[1440px]:h-[92px] min-[1440px]:w-[130px]"
            />
        </span>

                        <div className="flex w-full flex-col items-start gap-5 font-sans normal-case min-[810px]:w-[440px] min-[1440px]:w-[400px] min-[1440px]:shrink-0">
                            <p className="font-[family-name:var(--font-sans)] text-[17px] font-normal leading-[1.5] tracking-normal text-[#efece4]/70">
                                Tailor-made safaris, beach escapes and mountain treks across East
                                Africa — planned by locals who'd rather you feel the wild than just
                                see it.
                            </p>

                            <Link
                                href="/plan"
                                className="inline-flex w-fit items-center gap-2.5 border-b border-[#efece4]/50 pb-1 font-[family-name:var(--font-sans)] text-base font-medium leading-[1.3] tracking-[-0.01em] text-[#efece4] transition-colors hover:border-[#efece4]"
                            >
                                Plan your trip ↗
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}