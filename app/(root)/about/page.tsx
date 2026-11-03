import React from "react";
import Link from "next/link";
import {
    ArrowUpRight,
    Compass,
    Heart,
    MapPin,
    MessageCircle,
    Leaf,
    Route,
    Sparkles,
    Users,
} from "lucide-react";
import PageHero from "@/components/pages-hero";
import ScrollWordReveal from "@/components/ui/scroll-reveal";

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

const Page = () => {
    return (
        <div>
            <div className="relative">
                <PageHero
                    title="More about us"
                    image="https://images.unsplash.com/photo-1561190717-706e279f40a8?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
                    items={[
                        { title: "Local guides", text: "Journeys led by people who grew up on the land you're exploring." },
                        { title: "Built around you", text: "Your pace, your style, your budget, with no cookie-cutter itineraries." },
                        { title: "Small groups", text: "More time with the wildlife and the culture, less time in a queue." },
                    ]}
                />
                <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-black/70 to-transparent" />
            </div>

            <div className="bg-black py-32 text-gray-200">
                <div className="container mx-auto space-y-24 px-4">
                    {/* Story */}
                    <div className="space-y-9">
                        <ScrollWordReveal
                            className="max-w-[56ch] text-xl font-medium"
                            text="The name Fruitfulness Travel reflects our philosophy. We believe that every journey should bear fruit, whether it's the fruit of knowledge, new friendships, personal growth, or a deeper understanding of the world."
                        />
                        <div className="space-y-6">
                            <div className="border-l-4 border-emerald-500 px-5 text-3xl italic">
                                &ldquo;We believe that the best journeys aren&apos;t measured in miles, but in moments.&rdquo;
                            </div>

                            <p className="max-w-3xl text-[15px]">
                                Fruitfulness Travel was founded on a simple, yet powerful idea: that travel should be a deeply rewarding and enriching experience. The name itself is our promise to you. We&apos;re dedicated to cultivating journeys that bear fruit: the fruit of newfound knowledge, lasting memories, and meaningful connections.
                            </p>
                            <p className="max-w-3xl text-[15px]">
                                In a world of generic tours, we stand for something different. Our mission is to go beyond the usual tourist trail to curate authentic, immersive, and transformative experiences. We don&apos;t just show you a place; we help you connect with its culture, its people, and its spirit.
                            </p>
                            <p className="max-w-3xl text-[15px]">
                                Our team of expert travelers and guides are passionate about sharing the world in a way that truly enriches your life. Whether you&apos;re seeking a serene escape, an adventurous expedition, or a cultural deep dive, we&apos;ll design a journey that is truly fruitful. We also collaborate closely with local partners to ensure every aspect of your travel experience is meaningful and impactful.
                            </p>
                        </div>
                    </div>

                    {/* Values */}
                    <div className="space-y-8">
                        <div className="space-y-2">
                            <span className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
                                What we stand for
                            </span>
                            <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
                                Our promise to every traveler
                            </h2>
                        </div>
                        <div className="grid gap-4 sm:grid-cols-4">
                            {values.map((v) => {
                                const Icon = v.icon;
                                return (
                                    <div
                                        key={v.title}
                                        className="rounded-3xl border border-white/10 bg-zinc-950/70 p-6 transition-colors hover:border-white/20"
                                    >
                                        <div className="flex size-11 items-center justify-center rounded-xl bg-white/10">
                                            <Icon className="size-5 text-emerald-400" />
                                        </div>
                                        <h3 className="mt-4 text-lg font-semibold text-white">{v.title}</h3>
                                        <p className="mt-2 text-sm leading-relaxed text-zinc-400">{v.text}</p>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* How it works */}
                    <div className="space-y-8">
                        <div className="space-y-2">
                            <span className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
                                How it works
                            </span>
                            <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
                                From first idea to final farewell
                            </h2>
                        </div>
                        <ol className="grid gap-4 md:grid-cols-4">
                            {steps.map((s, i) => {
                                const Icon = s.icon;
                                return (
                                    <li
                                        key={s.title}
                                        className="relative rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.02] p-6"
                                    >
                                        <span className="absolute right-5 top-4 text-5xl font-bold text-white/5">
                                            {i + 1}
                                        </span>
                                        <Icon className="size-6 text-emerald-400" />
                                        <h3 className="mt-4 font-semibold text-white">{s.title}</h3>
                                        <p className="mt-2 text-xs leading-relaxed text-zinc-400">{s.text}</p>
                                    </li>
                                );
                            })}
                        </ol>
                    </div>

                    {/* Destinations */}
                    <div className="space-y-8">
                        <div className="space-y-2">
                            <span className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
                                Where we take you
                            </span>
                            <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
                                East Africa, done properly
                            </h2>
                        </div>
                        <div className="grid gap-4 md:grid-cols-3">
                            {destinations.map((d) => (
                                <Link
                                    key={d.name}
                                    href="/destinations"
                                    className="group flex items-center justify-between rounded-3xl border border-white/10 bg-zinc-950/70 p-6 transition-colors hover:border-emerald-500/40"
                                >
                                    <div>
                                        <h3 className="text-xl font-semibold text-white">{d.name}</h3>
                                        <p className="mt-1 text-xs text-zinc-400">{d.tagline}</p>
                                    </div>
                                    <ArrowUpRight className="size-5 text-zinc-500 transition group-hover:text-emerald-400" />
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* CTA */}
                    <div className="rounded-3xl border border-emerald-500/20 bg-emerald-950/20 p-8 text-center backdrop-blur-sm md:p-12">
                        <h2 className="text-2xl font-semibold text-white md:text-3xl">
                            Ready for a journey that bears fruit?
                        </h2>
                        <p className="mx-auto mt-2 max-w-xl text-sm text-zinc-300">
                            Tell us what you have in mind and we&apos;ll design something around you.
                        </p>
                        <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
                            <Link
                                href="/plan-trip"
                                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-semibold text-black transition hover:bg-zinc-200"
                            >
                                Plan your trip
                                <ArrowUpRight className="size-4" />
                            </Link>
                            <Link
                                href="/faq"
                                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-xs font-semibold text-white transition hover:bg-white/10"
                            >
                                Read the FAQ
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Page;