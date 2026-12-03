import FlowingMenu from "@/components/FlowingMenu";
import React from "react";
import { display, serif, sans, mono } from "@/lib/fonts";

const tourTypes = [
    {
        text: "Beach",
        link: "/tours?type=beach",
        marquee: "Diani · Lamu · Zanzibar · Watamu",
        meta: "12 tours",
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&auto=format&fit=crop&q=60",
    },
    {
        text: "Mountains",
        link: "/tours?type=mountains",
        marquee: "Kilimanjaro · Mt Kenya · Rwenzori · Aberdares",
        meta: "2 tours",
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&auto=format&fit=crop&q=60",
    },
    {
        text: "Wildlife",
        link: "/tours?type=wildlife",
        marquee: "Maasai Mara · Serengeti · Amboseli · Tsavo",
        meta: "20 tours",
        image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=600&auto=format&fit=crop&q=60",
    },
    {
        text: "Cultural",
        link: "/tours?type=cultural",
        marquee: "Lamu Old Town · Maasai Villages · Swahili Coast · Bomas",
        meta: "15 tours",
        image: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=600&auto=format&fit=crop&q=60",
    },
];

export default function TourTypes() {
    return (
        <section
            className={`${display.variable} ${serif.variable} ${sans.variable} ${mono.variable} bg-[#0d0d0b] text-[#efece4]`}
        >
            <div className="mx-auto flex container flex-col gap-7 px-2 pb-16 pt-8 min-[810px]:gap-10 min-[810px]:px-8 min-[810px]:pb-[90px] min-[1440px]:gap-14 min-[1440px]:px-10 min-[1440px]:pb-[120px] min-[1440px]:pt-10">
                {/* Label */}
                <p className="font-[family-name:var(--font-mono)] text-xs font-medium uppercase leading-[1.4] tracking-[0.04em] text-[#efece4]/60">
                    (03) — Explore by type
                </p>

                {/* Header */}
                <div className="flex flex-col gap-6 min-[810px]:flex-row min-[810px]:items-end min-[810px]:justify-between">
                    <h2 className="font-[family-name:var(--font-display)] text-[46px] font-black uppercase leading-[0.95] tracking-[-0.01em] min-[810px]:text-[82px] min-[810px]:leading-[0.9] min-[1440px]:text-[132px] min-[1440px]:leading-[0.88]">
                        Pick your kind of{" "}
                        <span className="font-[family-name:var(--font-serif)] text-[48px] font-normal normal-case italic leading-[0.95] text-[#80FF00] underline decoration-[0.04em] underline-offset-[0.08em] min-[810px]:text-[86px] min-[810px]:leading-[0.92] min-[1440px]:text-[136px] min-[1440px]:leading-[0.9]">
                            wild.
                        </span>
                    </h2>

                    <p className="max-w-[400px] font-[family-name:var(--font-sans)] text-[17px] leading-[1.5] text-[#efece4]/70">
                        From untamed wilderness and sunlit shores to sacred mountain
                        summits.
                    </p>
                </div>

                {/* the menu fills its parent, so give the parent an explicit height */}
                <div className="h-[420px] overflow-hidden font-[family-name:var(--font-display)] font-black uppercase tracking-[-0.01em] md:h-[540px]">
                    <FlowingMenu
                        items={tourTypes}
                        speed={40}
                        stretch={0.3}
                        magnet={0.15}
                        followCursor={0.4}
                        textColor="#efece4"
                        bgColor="#0d0d0b"
                        marqueeBgColor="#80FF00"
                        marqueeTextColor="#0d0d0b"
                        direction="alternate"
                        duration={0.45}
                        bandInset={0}
                        bandRadius={0}
                        carryContent={false}
                        dividers
                        dimInactive
                        align="left"
                        showIndex
                        showArrow
                        imageShape="rounded"
                        intro
                    />
                </div>
            </div>
        </section>
    );
}