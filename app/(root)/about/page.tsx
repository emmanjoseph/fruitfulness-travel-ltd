import React from "react";
import Link from "next/link";
import {ArrowUpRight, Compass, Heart, Leaf, MapPin, MessageCircle, Route, Sparkles, Users} from "lucide-react";
import PageHero from "@/components/pages-hero";
import { display, serif, sans, mono } from "@/lib/fonts";

const wrap = "mx-auto max-w-[1440px] px-5 min-[810px]:px-8 min-[1440px]:px-10";
const padY = "py-16 min-[810px]:py-[90px] min-[1440px]:py-[120px]";

const label =
    "font-[family-name:var(--font-mono)] text-xs font-medium uppercase leading-[1.4] tracking-[0.04em]";

const sectionTitle =
    "font-[family-name:var(--font-display)] text-[46px] font-black uppercase leading-[0.95] tracking-[-0.01em] min-[810px]:text-[82px] min-[810px]:leading-[0.9] min-[1440px]:text-[132px] min-[1440px]:leading-[0.88]";

const accentWord =
    "font-[family-name:var(--font-serif)] text-[1.04em] font-normal normal-case italic leading-[0.95] text-[#ff3d17] underline decoration-[0.04em] underline-offset-[0.08em]";

const body =
    "font-[family-name:var(--font-sans)] text-[17px] leading-[1.5] text-[#efece4]/70";

const rule = "border-[#efece4]/15";

export const metadata = {
    title: "Fruitfulness Travel | About Us",
    description: "Learn more about our mission and values.",
};

const Page = () => {
    return (
        <div>
            <div className="relative">
                <PageHero
                    title="More about us"
                    image="https://images.unsplash.com/photo-1561190717-706e279f40a8?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
                    items={[
                        { title: "Local guides", text: "Journeys led by people who grew up on the land you're exploring." },
                        { title: "Built around you", text: "Your pace, your style, your budget, with no cookie-cutter tours." },
                        { title: "Small groups", text: "More time with the wildlife and the culture, less time in a queue." },
                    ]}
                />
                <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-black/70 to-transparent" />
            </div>

            <div className={`${display.variable} ${serif.variable} ${sans.variable} ${mono.variable}`}>
                {/* (01) Story */}
                <section className="bg-[#0d0d0b] text-[#efece4]">
                    <div className={`${wrap} ${padY} flex flex-col gap-10 min-[1440px]:gap-14`}>
                        <p className={`${label} text-[#efece4]/60`}>(01) — Our story</p>

                        <p className="max-w-[48ch] font-[family-name:var(--font-serif)] text-[28px] leading-[1.14] tracking-[-0.01em] min-[810px]:text-[40px] min-[810px]:leading-[1.1] min-[810px]:tracking-[-0.02em] min-[1440px]:text-[48px]">
                            The name Fruitfulness Travel reflects our philosophy. We believe
                            that every journey should bear fruit, whether it’s the fruit of
                            knowledge, new friendships, personal growth, or a deeper
                            understanding of the world.
                        </p>

                        <div className={`grid gap-6 border-t ${rule} pt-8 min-[810px]:grid-cols-[4fr_8fr] min-[810px]:gap-8 min-[810px]:pt-10`}>
                            <p className={`${label} text-[#efece4]/60`}>The idea</p>
                            <div className="flex max-w-[60ch] flex-col gap-6">
                                <p className={body}>
                                    Fruitfulness Travel was founded on a simple, yet powerful idea: that travel should be a deeply rewarding and enriching experience. The name itself is our promise to you. We’re dedicated to cultivating journeys that bear fruit: the fruit of newfound knowledge, lasting memories, and meaningful connections.
                                </p>
                                <p className={body}>
                                    In a world of generic tours, we stand for something different. Our mission is to go beyond the usual tourist trail to curate authentic, immersive, and transformative experiences. We don’t just show you a place; we help you connect with its culture, its people, and its spirit.
                                </p>
                                <p className={body}>
                                    Our team of expert travelers and guides are passionate about sharing the world in a way that truly enriches your life. Whether you’re seeking a serene escape, an adventurous expedition, or a cultural deep dive, we’ll design a journey that is truly fruitful. We also collaborate closely with local partners to ensure every aspect of your travel experience is meaningful and impactful.
                                </p>
                            </div>
                        </div>

                        <blockquote className="max-w-[18ch] pt-6 font-[family-name:var(--font-serif)] text-[40px] leading-[1] tracking-[-0.02em] min-[810px]:max-w-[22ch] min-[810px]:text-[72px] min-[1440px]:max-w-[24ch] min-[1440px]:text-[104px] min-[1440px]:leading-[0.96]">
                            “We believe that the best journeys aren’t measured in miles, but
                            in <span className="italic text-[#ff3d17] underline decoration-[0.04em] underline-offset-[0.08em]">moments.</span>”
                        </blockquote>
                    </div>
                </section>

                {/* (02) Values */}
                <section className="bg-[#0d0d0b] text-[#efece4]">
                    <div className={`${wrap} flex flex-col gap-8 pb-16 min-[810px]:gap-10 min-[810px]:pb-[90px] min-[1440px]:gap-14 min-[1440px]:pb-[120px]`}>
                        <p className={`${label} text-[#efece4]/60`}>(02) — What we stand for</p>

                        <div className="flex items-start gap-2.5">
                            <h2 className={sectionTitle}>Our promise</h2>
                            <span
                                aria-hidden
                                className="font-[family-name:var(--font-serif)] text-[28px] italic leading-none text-[#ff3d17] min-[810px]:text-[44px] min-[1440px]:text-[72px]"
                            >
                                {String(values.length).padStart(2, "0")}
                            </span>
                        </div>

                        <ul className={`border-b ${rule}`}>
                            {values.map((v, i) => (
                                <li
                                    key={v.title}
                                    className={`grid gap-3 border-t ${rule} py-7 min-[810px]:grid-cols-[1fr_5fr_6fr] min-[810px]:gap-8 min-[810px]:py-9`}
                                >
                                    <span className={`${label} pt-2 text-[#efece4]/50`}>
                                        ({String(i + 1).padStart(2, "0")})
                                    </span>
                                    <h3 className="font-[family-name:var(--font-serif)] text-[30px] leading-[1.05] tracking-[-0.01em] min-[1440px]:text-[44px]">
                                        {v.title}
                                    </h3>
                                    <p className={`${body} max-w-[52ch]`}>{v.text}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                {/* (03) How it works */}
                <section className="bg-[#22211e] text-[#efece4]">
                    <div className={`${wrap} ${padY} flex flex-col gap-8 min-[810px]:gap-10 min-[1440px]:gap-14`}>
                        <p className={`${label} text-[#efece4]/60`}>(03) — How it works</p>

                        <h2 className={`${sectionTitle} max-w-[14ch] min-[810px]:text-[72px] min-[1440px]:text-[104px]`}>
                            From first idea to <span className={accentWord}>final farewell.</span>
                        </h2>

                        <ol className="grid gap-x-6 gap-y-10 min-[810px]:grid-cols-2 min-[1440px]:grid-cols-4">
                            {steps.map((s, i) => (
                                <li key={s.title} className={`flex flex-col gap-5 border-t ${rule} pt-6`}>
                                    <span className="font-[family-name:var(--font-display)] text-[64px] font-black leading-[0.9] tracking-[-0.01em] text-[#ff3d17] min-[810px]:text-[92px] min-[1440px]:text-[150px]">
                                        {String(i + 1).padStart(2, "0")}
                                    </span>
                                    <h3 className="font-[family-name:var(--font-serif)] text-[30px] leading-[1.1] tracking-[-0.01em]">
                                        {s.title}
                                    </h3>
                                    <p className={body}>{s.text}</p>
                                </li>
                            ))}
                        </ol>
                    </div>
                </section>

                {/* (04) Destinations */}
                <section className="bg-[#0d0d0b] text-[#efece4]">
                    <div className={`${wrap} ${padY} flex flex-col gap-8 min-[810px]:gap-10 min-[1440px]:gap-14`}>
                        <p className={`${label} text-[#efece4]/60`}>(04) — Where we take you</p>

                        <p className="max-w-[28ch] font-[family-name:var(--font-serif)] text-[28px] leading-[1.14] tracking-[-0.01em] min-[810px]:text-[40px] min-[1440px]:text-[48px]">
                            East Africa, done properly.
                        </p>

                        <div className={`border-b ${rule}`}>
                            {destinations.map((d) => (
                                <Link
                                    key={d.name}
                                    href="/destinations"
                                    className={`group flex flex-col gap-2 border-t ${rule} px-3 py-6 transition-colors hover:bg-[#ff3d17] hover:text-[#0d0d0b] min-[810px]:flex-row min-[810px]:items-center min-[810px]:justify-between min-[810px]:gap-8 min-[810px]:px-6`}
                                >
                                    <span className={sectionTitle}>{d.name}</span>
                                    <span className="flex items-center gap-4">
                                        <span className={`${label} text-[#efece4]/60 transition-colors group-hover:text-[#0d0d0b]/80`}>
                                            {d.tagline}
                                        </span>
                                        <ArrowUpRight className="hidden size-8 shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 min-[810px]:block" />
                                    </span>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>

                {/* (05) CTA */}
                <section className="relative overflow-hidden bg-[#ff3d17] text-[#0d0d0b]">
                    <div
                        aria-hidden
                        className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(to_right,transparent_0,transparent_71px,rgba(13,13,11,0.12)_71px,rgba(13,13,11,0.12)_72px)]"
                    />
                    <div className={`${wrap} relative flex flex-col gap-7 pb-14 pt-12 min-[810px]:pb-16 min-[810px]:pt-14 min-[1440px]:gap-9 min-[1440px]:pb-20 min-[1440px]:pt-[70px]`}>
                        <p className={label}>(05) — Plan your trip</p>

                        <h2 className="flex flex-col">
                            <span className="font-[family-name:var(--font-display)] text-[84px] font-black uppercase leading-[0.88] tracking-[-0.01em] min-[810px]:text-[150px] min-[810px]:leading-[0.86] min-[1440px]:text-[220px] min-[1440px]:leading-[0.84]">
                                Ready for a journey
                            </span>
                            <span className="font-[family-name:var(--font-serif)] text-[60px] font-normal italic leading-[0.95] tracking-[-0.02em] min-[810px]:text-[130px] min-[810px]:leading-[0.9] min-[1440px]:text-[190px]">
                                that bears fruit?
                            </span>
                        </h2>

                        <div className="flex flex-col gap-6 min-[810px]:flex-row min-[810px]:items-center min-[810px]:justify-between">
                            <div className="flex flex-wrap items-center gap-x-7 gap-y-5">
                                <Link
                                    href="/plan-trip"
                                    className="inline-flex h-[53px] items-center gap-2 rounded-full bg-[#0d0d0b] px-6 font-[family-name:var(--font-sans)] text-base font-medium tracking-[-0.01em] text-[#efece4] transition-transform hover:scale-[1.03]"
                                >
                                    Plan your trip <ArrowUpRight className="size-4" />
                                </Link>
                                <Link
                                    href="/faq"
                                    className="border-b-2 border-[#0d0d0b] pb-1 font-[family-name:var(--font-sans)] text-base font-medium leading-[1.3] tracking-[-0.01em]"
                                >
                                    Read the FAQ
                                </Link>
                            </div>
                            <p className={label}>Local guides · Small groups</p>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default Page;

const values = [
    {
        icon: Compass,
        title: "Authentic over generic",
        text: "We go beyond the usual tourist trail to curate immersive experiences that connect you with a place and its people.",
    },
    {
        icon: Users,
        title: "Local knowledge",
        text: "Our guides grew up on the land you're exploring, so you get the stories and the spots no brochure includes.",
    },
    {
        icon: Leaf,
        title: "Responsible travel",
        text: "We work closely with partners so every journey is meaningful and leaves a positive impact on the communities we visit.",
    },
    {
        icon: Heart,
        title: "Journeys that bear fruit",
        text: "Knowledge, friendships, growth and lasting memories: that's what we plan every trip around.",
    },
];

const steps = [
    {
        icon: MessageCircle,
        title: "Tell us your dream",
        text: "Share your pace, style, interests and budget. No question is too small.",
    },
    {
        icon: Route,
        title: "We design your journey",
        text: "Our team crafts a custom itinerary built around you, never a cookie-cutter package.",
    },
    {
        icon: Sparkles,
        title: "Refine together",
        text: "We adjust lodges, routes and experiences until it feels exactly right.",
    },
    {
        icon: MapPin,
        title: "Travel with confidence",
        text: "Your guide and our Nairobi team are with you from arrival to farewell.",
    },
];

const destinations = [
    { name: "Kenya", tagline: "Savannahs, coast and the great migration" },
    { name: "Tanzania", tagline: "Serengeti plains and Kilimanjaro views" },
    { name: "Uganda", tagline: "Gorillas, forests and the source of the Nile" },
];