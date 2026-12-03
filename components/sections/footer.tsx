import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { display, serif, sans, mono } from "@/lib/fonts";
import {connection} from "next/server"

const explore = [
    { title: "Tours", href: "/tours" },
    { title: "About us", href: "/about" },
    { title: "Enquire", href: "/enquire" },
    { title: "Contact us", href: "/contact" },
];

const destinations = [
    { title: "Sandy beach and marine life", href: "/destinations/maasai-mara" },
    { title: "Wildlife safaris", href: "/destinations/amboseli" },
    { title: "Culture", href: "/destinations/ngorongoro" },
    { title: "Mountains", href: "/destinations/nairobi" },
];

const legal = [
    { title: "Privacy Policy", href: "/privacy" },
    { title: "Terms & Conditions", href: "/terms" },
];

// add your real profile URLs; entries with an empty href are hidden
const socials = [
    { title: "Instagram", href: "" },
    { title: "Facebook", href: "" },
].filter((s) => s.href);

const labelClass =
    "font-[family-name:var(--font-mono)] text-xs font-medium uppercase leading-[1.4] tracking-[0.04em] text-[#efece4]/60";

const linkClass =
    "font-[family-name:var(--font-sans)] text-[17px] font-medium leading-[1.3] tracking-[-0.01em] text-[#efece4] transition-colors hover:text-[#ff3d17]";

function Column({
                    title,
                    links,
                    external = false,
                }: {
    title: string;
    links: { title: string; href: string }[];
    external?: boolean;
}) {
    return (
        <div className="flex flex-col gap-3">
            <h3 className={labelClass}>{title}</h3>
            <ul className="flex flex-col gap-2.5">
                {links.map((l) => (
                    <li key={l.href + l.title}>
                        {external ? (
                            <a
                                href={l.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={linkClass}
                            >
                                {l.title}
                            </a>
                        ) : (
                            <Link href={l.href} className={linkClass}>
                                {l.title}
                            </Link>
                        )}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default async function Footer() {
    await connection()
    const year = new Date().getFullYear();

    return (
        <footer
            className={`${display.variable} ${serif.variable} ${sans.variable} ${mono.variable} overflow-hidden bg-[#0d0d0b] text-[#efece4]`}
        >
            <div className="mx-auto flex container flex-col gap-9 px-5 pb-6 pt-10 min-[810px]:gap-12 min-[810px]:px-2 min-[810px]:pb-7 min-[810px]:pt-12 min-[1440px]:gap-[60px] min-[1440px]:px-2 min-[1440px]:pb-8 min-[1440px]:pt-[60px]">
                {/* Columns */}
                <div className="grid grid-cols-2 gap-x-6 gap-y-9 min-[810px]:grid-cols-4">
                    <div className="col-span-2 flex flex-col gap-3 min-[810px]:col-span-1">
                        <h3 className={labelClass}>Fruitfulness Travel</h3>
                        <p className="max-w-[30ch] font-[family-name:var(--font-sans)] text-[17px] leading-[1.5] text-[#efece4]/70">
                            Wildlife safaris and coastal escapes that bring you closer to
                            the beauty of East Africa.
                        </p>
                    </div>

                    <Column title="Explore" links={explore} />
                    <Column title="Destinations" links={destinations} />
                    {socials.length > 0 && (
                        <Column title="Follow" links={socials} external />
                    )}
                </div>

                {/* Wordmark */}
                <p
                    aria-hidden
                    className="select-none whitespace-nowrap text-center font-[family-name:var(--font-display)] text-[16vw] font-black uppercase leading-[0.8] tracking-[-0.01em] min-[1440px]:text-[250px]"
                >
                    Fruitfulness
                </p>

                {/* Bottom row */}
                <div className="flex flex-col gap-4 min-[810px]:flex-row min-[810px]:items-center min-[810px]:justify-between">
                    <p className={labelClass}>© {year} Fruitfulness Travel Limited</p>

                    <ul className="flex flex-wrap gap-x-6 gap-y-2">
                        {legal.map((l) => (
                            <li key={l.href}>
                                <Link
                                    href={l.href}
                                    className={`${labelClass} transition-colors hover:text-[#efece4]`}
                                >
                                    {l.title}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                        <Link
                            href="/enquire"
                            className="group inline-flex items-center gap-1 border-b border-[#efece4]/50 pb-0.5 font-[family-name:var(--font-sans)] text-base font-medium leading-[1.3] tracking-[-0.01em] transition-colors hover:border-[#efece4]"
                        >
                            Plan your adventure
                            <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </Link>

                        <Link href="#" className={`${labelClass} transition-colors hover:text-[#efece4]`}>
                            Build and launch modern apps ↗
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}