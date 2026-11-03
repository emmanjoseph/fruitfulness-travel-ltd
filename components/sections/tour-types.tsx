import FlowingMenu from "@/components/FlowingMenu";
import React from "react";
import ScrollWordReveal from "@/components/ui/scroll-reveal";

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
        <section className={'bg-black'}>
            <section className="mx-auto w-full container px-2 py-24 space-y-12">
                <div className="flex flex-col space-y-6">
                    <span className="text-[15px] uppercase font-bold text-muted-foreground">[Explore major destination types ]</span>
                    <ScrollWordReveal
                        className={'text-3xl uppercase font-bold text-white max-w-[36ch]'}
                        text="From untamed wilderness and sunlit shores to sacred mountain summits."
                    />
                </div>
                {/* the menu fills its parent, so give the parent an explicit height */}
                <div className="h-[420px] overflow-hidden md:h-[540px]">
                    <FlowingMenu
                        items={tourTypes}
                        speed={40}
                        stretch={0.3}
                        magnet={0.15}
                        followCursor={0.4}
                        textColor="#ffffff"
                        bgColor="#120F17"
                        marqueeBgColor="#ffffff"
                        marqueeTextColor="#120F17"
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
            </section>
        </section>

    );
}