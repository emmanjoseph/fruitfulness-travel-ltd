import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { blogs } from "@/lib/mock-trips";
import { display, serif, sans, mono } from "@/lib/fonts";

type Params = Promise<{ slug: string }>;
export const instant = false;

export function generateStaticParams() {
    return blogs.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
    const { slug } = await params;
    const post = blogs.find((b) => b.slug === slug);
    if (!post) return {};

    return {
        title: post.title,
        description: post.description,
        openGraph: {
            title: post.title,
            description: post.description,
            images: [post.image],
        },
    };
}

const wrap =
    "mx-auto max-w-[1440px] px-5 min-[810px]:px-8 min-[1440px]:px-10";

const label =
    "font-[family-name:var(--font-mono)] text-xs font-medium uppercase leading-[1.4] tracking-[0.04em]";

const body =
    "font-[family-name:var(--font-sans)] text-[17px] leading-[1.6] text-[#efece4]/75";

const rule = "border-[#efece4]/15";

const pad = (n: number) => String(n).padStart(2, "0");

const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC",
    });

export default async function BlogPost({ params }: { params: Params }) {
    const { slug } = await params;
    const post = blogs.find((b) => b.slug === slug);
    if (!post) notFound();

    // "Main title: subtitle" → display headline + serif subtitle
    const [main, ...rest] = post.title.split(":");
    const sub = rest.join(":").trim();

    const more = blogs.filter((b) => b.slug !== post.slug).slice(0, 3);

    return (
        <article
            className={`${display.variable} ${serif.variable} ${sans.variable} ${mono.variable} bg-[#0d0d0b] text-[#efece4]`}
        >
            {/* Header */}
            <header>
                <div className={`${wrap} flex flex-col gap-7 pb-10 pt-24 min-[810px]:gap-10 min-[810px]:pb-14 min-[810px]:pt-32 min-[1440px]:gap-12 min-[1440px]:pt-40`}>
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <Link
                            href="/blogs"
                            className={`${label} inline-flex items-center gap-2 text-[#efece4]/60 transition-colors hover:text-[#efece4]`}
                        >
                            <ArrowLeft className="size-3.5" /> Journal
                        </Link>
                        <p className={`${label} flex gap-4 text-[#efece4]/60`}>
                            {post.featured && <span className="text-[#ff3d17]">Featured</span>}
                            <span>{post.category}</span>
                        </p>
                    </div>

                    <h1>
                        <span className="block font-(family-name:--font-display) text-[46px] font-black uppercase leading-[0.95] tracking-[-0.01em] min-[810px]:text-[82px] min-[810px]:leading-[0.9] min-[1440px]:text-[132px] min-[1440px]:leading-[0.88]">
                            {main}
                        </span>
                        {sub && (
                            <>
                                <span className="sr-only">: </span>
                                <span className="mt-4 block max-w-[24ch] font-serif text-[30px] italic leading-[1.05] tracking-[-0.02em] text-[#efece4]/80 min-[810px]:mt-6 min-[810px]:text-[48px] min-[1440px]:max-w-[28ch] min-[1440px]:text-[64px]">
                                    {sub}
                                </span>
                            </>
                        )}
                    </h1>

                    <dl className={`grid grid-cols-2 gap-x-6 gap-y-6 border-t ${rule} pt-6 min-[810px]:grid-cols-4`}>
                        {[
                            { k: "Written by", v: post.author },
                            { k: "Published", v: formatDate(post.date) },
                            { k: "Reading time", v: post.readTime },
                            { k: "Category", v: post.category },
                        ].map((m) => (
                            <div key={m.k} className="flex flex-col gap-2">
                                <dt className={`${label} text-[#efece4]/60`}>{m.k}</dt>
                                <dd className="font-[family-name:var(--font-sans)] text-base font-medium tracking-[-0.01em]">
                                    {m.v}
                                </dd>
                            </div>
                        ))}
                    </dl>
                </div>

                <div className={wrap}>
                    <div className="relative aspect-[4/3] overflow-hidden rounded-[4px] min-[810px]:aspect-[21/9]">
                        <Image
                            src={post.image}
                            alt={post.title}
                            fill
                            priority
                            sizes="100vw"
                            className="object-cover"
                        />
                    </div>
                </div>
            </header>

            {/* Lead + story */}
            <section>
                <div className={`${wrap} flex flex-col gap-10 py-16 min-[810px]:gap-14 min-[810px]:py-[90px] min-[1440px]:gap-16 min-[1440px]:py-[120px]`}>
                    <p className="max-w-[40ch] font-[family-name:var(--font-serif)] text-[28px] leading-[1.14] tracking-[-0.01em] min-[810px]:text-[40px] min-[810px]:leading-[1.1] min-[1440px]:text-[48px]">
                        {post.description}
                    </p>

                    <div className="grid gap-12 min-[810px]:grid-cols-[4fr_8fr] min-[810px]:gap-8 min-[1440px]:gap-24">
                        {/* Sticky destinations */}
                        <aside className="flex flex-col gap-4 min-[810px]:sticky min-[810px]:top-24 min-[810px]:self-start">
                            <h2 className={`${label} text-[#efece4]/60`}>Destinations in this story</h2>
                            <ul className={`border-b ${rule}`}>
                                {post.destinations?.map((d, i) => (
                                    <li
                                        key={d}
                                        className={`flex items-baseline gap-4 border-t ${rule} py-3.5`}
                                    >
                                        <span className={`${label} w-6 shrink-0 text-[#ff3d17]`}>
                                            {pad(i + 1)}
                                        </span>
                                        <span className="font-[family-name:var(--font-sans)] text-base leading-[1.3] text-[#efece4]/85">
                                            {d}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </aside>

                        {/* Sections */}
                        <div className={`border-b ${rule}`}>
                            {post.content.map((s, i) => (
                                <section
                                    key={s.heading}
                                    className={`flex flex-col gap-4 border-t ${rule} py-8 min-[810px]:py-10`}
                                >
                                    <p className={`${label} text-[#efece4]/50`}>({pad(i + 1)})</p>
                                    <h2 className="font-[family-name:var(--font-serif)] text-[32px] leading-[1.05] tracking-[-0.01em] min-[1440px]:text-[48px]">
                                        {s.heading}
                                    </h2>
                                    <p className={`${body} max-w-[60ch]`}>{s.body}</p>
                                </section>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Fun facts */}
            {post.funFacts?.length > 0 && (
                <section className="bg-[#22211e]">
                    <div className={`${wrap} flex flex-col gap-8 py-16 min-[810px]:gap-10 min-[810px]:py-[90px] min-[1440px]:gap-14 min-[1440px]:py-[120px]`}>
                        <p className={`${label} text-[#efece4]/60`}>Fun facts</p>

                        <ul className="grid gap-x-6 gap-y-10 min-[810px]:grid-cols-3">
                            {post.funFacts.map((f, i) => (
                                <li key={f} className={`flex flex-col gap-5 border-t ${rule} pt-6`}>
                                    <span className="font-[family-name:var(--font-display)] text-[64px] font-black leading-[0.9] text-[#ff3d17] min-[810px]:text-[92px] min-[1440px]:text-[130px]">
                                        {pad(i + 1)}
                                    </span>
                                    <p className="font-[family-name:var(--font-serif)] text-[24px] leading-[1.15] tracking-[-0.01em] min-[1440px]:text-[28px]">
                                        {f}
                                    </p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>
            )}

            {/* Travel tips */}
            {post.travelTips?.length > 0 && (
                <section>
                    <div className={`${wrap} grid gap-8 py-16 min-[810px]:grid-cols-[4fr_8fr] min-[810px]:gap-8 min-[810px]:py-[90px] min-[1440px]:gap-24 min-[1440px]:py-[120px]`}>
                        <div className="flex flex-col gap-4">
                            <p className={`${label} text-[#efece4]/60`}>Before you go</p>
                            <h2 className="font-[family-name:var(--font-display)] text-[46px] font-black uppercase leading-[0.95] tracking-[-0.01em] min-[810px]:text-[64px] min-[1440px]:text-[96px] min-[1440px]:leading-[0.9]">
                                Travel{" "}
                                <span className="font-[family-name:var(--font-serif)] text-[1.04em] font-normal normal-case italic text-[#ff3d17] underline decoration-[0.04em] underline-offset-[0.08em]">
                                    tips.
                                </span>
                            </h2>
                        </div>

                        <ul className={`border-b ${rule}`}>
                            {post.travelTips.map((t, i) => (
                                <li
                                    key={t}
                                    className={`flex items-baseline gap-4 border-t ${rule} py-5 min-[810px]:gap-6 min-[810px]:py-6`}
                                >
                                    <span className={`${label} w-6 shrink-0 text-[#ff3d17]`}>{pad(i + 1)}</span>
                                    <p className="font-[family-name:var(--font-sans)] text-[17px] leading-[1.5] text-[#efece4]/85 min-[1440px]:text-[19px]">
                                        {t}
                                    </p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>
            )}

            {/* CTA */}
            <section className="relative overflow-hidden bg-[#ff3d17] text-[#0d0d0b]">
                <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(to_right,transparent_0,transparent_71px,rgba(13,13,11,0.12)_71px,rgba(13,13,11,0.12)_72px)]"
                />
                <div className={`${wrap} relative flex flex-col gap-7 pb-14 pt-12 min-[810px]:pb-16 min-[810px]:pt-14 min-[1440px]:pb-20 min-[1440px]:pt-[70px]`}>
                    <p className={label}>Ready when you are</p>

                    <h2 className="font-[family-name:var(--font-display)] text-[56px] font-black uppercase leading-[0.9] tracking-[-0.01em] min-[810px]:text-[110px] min-[1440px]:text-[170px] min-[1440px]:leading-[0.86]">
                        See it{" "}
                        <span className="font-[family-name:var(--font-serif)] text-[1.04em] font-normal normal-case italic">
                            yourself.
                        </span>
                    </h2>

                    <div className="flex flex-wrap items-center gap-x-7 gap-y-5">
                        <Link
                            href="/tours"
                            className="inline-flex h-[53px] items-center gap-2 rounded-full bg-[#0d0d0b] px-6 font-[family-name:var(--font-sans)] text-base font-medium tracking-[-0.01em] text-[#efece4] transition-transform hover:scale-[1.03]"
                        >
                            Browse tours <ArrowUpRight className="size-4" />
                        </Link>
                        <Link
                            href="/plan-trip"
                            className="border-b-2 border-[#0d0d0b] pb-1 font-[family-name:var(--font-sans)] text-base font-medium leading-[1.3] tracking-[-0.01em]"
                        >
                            Plan your trip
                        </Link>
                    </div>
                </div>
            </section>

            {/* More stories */}
            {more.length > 0 && (
                <section>
                    <div className={`${wrap} flex flex-col gap-8 py-16 min-[810px]:py-22.5 min-[1440px]:gap-10 min-[1440px]:py-30`}>
                        <div className="flex items-end justify-between gap-6">
                            <p className={`${label} text-[#efece4]/60`}>More stories</p>
                            <Link
                                href="/blogs"
                                className={`${label} text-[#efece4]/60 transition-colors hover:text-[#efece4]`}
                            >
                                All articles ↗
                            </Link>
                        </div>

                        <div className={`border-b ${rule}`}>
                            {more.map((b) => (
                                <Link
                                    key={b.slug}
                                    href={`/blogs/${b.slug}`}
                                    className={`group grid gap-2 border-t ${rule} px-3 py-6 transition-colors hover:bg-[#ff3d17] hover:text-[#0d0d0b] min-[810px]:grid-cols-[2fr_8fr_2fr] min-[810px]:items-baseline min-[810px]:gap-8 min-[810px]:px-6`}
                                >
                                    <span className={`${label} text-[#efece4]/60 group-hover:text-[#0d0d0b]/80`}>
                                        {b.category}
                                    </span>
                                    <span className="font-[family-name:var(--font-serif)] text-[26px] leading-[1.1] tracking-[-0.01em] min-[1440px]:text-[36px]">
                                        {b.title}
                                    </span>
                                    <span className={`${label} text-[#efece4]/60 group-hover:text-[#0d0d0b]/80 min-[810px]:text-right`}>
                                        {b.readTime}
                                    </span>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            )}
        </article>
    );
}