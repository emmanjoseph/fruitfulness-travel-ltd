import React from "react";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/pages-hero";
import { blogs } from "@/lib/mock-trips";
import { display, serif, sans, mono } from "@/lib/fonts";
import {ArrowUpRight} from "lucide-react";

const label =
    "font-[family-name:var(--font-mono)] text-xs font-medium uppercase leading-[1.4] tracking-[0.04em]";

// @ts-ignore
export const metadata = {
    title: "Travel Stories & Guides",
    description: "Discover the stories behind every journey.",
};
const wrap = "mx-auto max-w-[1440px] px-5 min-[810px]:px-8 min-[1440px]:px-10";

const Page = () => {
    return (
        <div className="relative">
            <PageHero
                title="Travel Stories & Guides"
                image="https://images.unsplash.com/photo-1503221043305-f7498f8b7888?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
                statement="Discover the stories behind every journey."
                items={[
                    {
                        title: "Destination Guides",
                        text: "Explore remarkable places, hidden gems, and unforgettable experiences across the world.",
                    },
                    {
                        title: "Travel Inspiration",
                        text: "Find fresh ideas, unique experiences, and inspiration for your next adventure.",
                    },
                    {
                        title: "Tips & Insights",
                        text: "Get practical advice on planning trips, choosing destinations, and travelling with confidence.",
                    },
                ]}
            />

            <section
                className={`${display.variable} ${serif.variable} ${sans.variable} ${mono.variable} bg-[#0d0d0b] text-[#efece4]`}
            >
                <div className="mx-auto flex max-w-[1440px] flex-col gap-7 px-5 pb-16 pt-14 min-[810px]:gap-10 min-[810px]:px-8 min-[810px]:pb-[90px] min-[810px]:pt-[72px] min-[1440px]:gap-14 min-[1440px]:px-10 min-[1440px]:pb-[120px] min-[1440px]:pt-[90px]">
                    <div className="flex items-end justify-between gap-6">
                        <p className={`${label} text-[#efece4]/60`}>(01) — Journal</p>
                        <p className={`${label} text-[#efece4]/60`}>
                            {String(blogs.length).padStart(2, "0")} articles
                        </p>
                    </div>

                    {blogs.length === 0 ? (
                        <p className="font-[family-name:var(--font-serif)] text-[30px] italic leading-[1.1] text-[#efece4]/60">
                            New stories are on the way.
                        </p>
                    ) : (
                        <div className="grid grid-cols-1 gap-x-6 gap-y-14 min-[810px]:grid-cols-2 min-[1440px]:grid-cols-3 min-[1440px]:gap-y-[72px]">
                            {blogs.map((b) => (
                                <BlogCard key={b.title} {...b} />
                            ))}
                        </div>
                    )}
                </div>
            </section>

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
    );
};
export default Page;

type BlogCardProps = {
    title: string;
    description: string;
    image: string;
    author: string;
    readTime: string;
    category: string;
    slug?: string; // optional: when present the card links to /blogs/[slug]
};

const BlogCard = ({ title, description, image, author, readTime, category, slug }: BlogCardProps) => {
    const card = (
        <article className="group flex flex-col gap-4">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[4px]">
                <Image
                    src={image}
                    alt={title}
                    fill
                    sizes="(min-width: 1440px) 33vw, (min-width: 810px) 50vw, 100vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                />
                <span
                    className={`${label} absolute left-4 top-4 rounded-full bg-[#0d0d0b]/70 px-3 py-1.5 text-[#efece4] backdrop-blur-sm`}
                >
                    {category}
                </span>
            </div>

            <div className="flex flex-col gap-3">
                <h3 className="font-[family-name:var(--font-serif)] text-[30px] leading-[1.05] tracking-[-0.01em] transition-colors group-hover:text-[#ff3d17]">
                    {title}
                </h3>
                <p className="line-clamp-3 max-w-[52ch] font-[family-name:var(--font-sans)] text-[17px] leading-[1.5] text-[#efece4]/70">
                    {description}
                </p>
                <p className={`${label} text-[#efece4]/60`}>
                    {author} — {readTime}
                </p>
            </div>
        </article>
    );

    return slug ? <Link href={`/blogs/${slug}`}>{card}</Link> : card;
};