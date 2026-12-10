import React from "react";
import Image from "next/image";
import Link from "next/link";
import { display, mono, sans, serif } from "@/lib/fonts";

const partnerships = [
    { name: "Safari Bookings", imgUrl: "/safari_booking.png", href: "" },
    { name: "Tourism Regulatory Authority", imgUrl: "/tra.png", href: "" },
    { name: "Tripadvisor", imgUrl: "/trip_advisor.png", href: "" },
    { name: "Get your guide", imgUrl: "/getyourguide-com.svg", href: "" },
    { name: "Booking.com", imgUrl: "/booking-com.svg", href: "" },
    { name: "Magical Kenya", imgUrl: "/magical-kenya.png", href: "" },
];

const cell =
    "group relative flex h-[140px] items-center justify-center border-t border-[#0d0d0b]/15 px-6 transition-colors hover:bg-[#f7f5f0] min-[810px]:h-[200px] min-[810px]:border-l min-[810px]:first:border-l-0";

const Partners = () => {
    return (
        <section
            className={`${display.variable} ${serif.variable} ${sans.variable} ${mono.variable} bg-white text-[#0d0d0b]`}
        >
            <div className="mx-auto flex container flex-col gap-7 px-2 pb-16 pt-14 min-[810px]:gap-10 min-[810px]:pb-[90px] min-[810px]:pt-[72px] min-[1440px]:gap-14 min-[1440px]:pb-[120px] min-[1440px]:pt-[90px]">
                <p className="font-[family-name:var(--font-mono)] text-xs font-medium uppercase leading-[1.4] tracking-[0.04em] text-[#0d0d0b]/60">
                    (07) — Our trusted
                </p>

                <h2 className="font-[family-name:var(--font-display)] text-[46px] font-black uppercase leading-[0.95] tracking-[-0.01em] min-[810px]:text-[82px] min-[810px]:leading-[0.9] min-[1440px]:text-[132px] min-[1440px]:leading-[0.88]">
                    Partners &{" "}
                    <span className="font-[family-name:var(--font-serif)] text-[48px] font-normal normal-case italic leading-[0.95] text-[#ff3d17] underline decoration-[0.04em] underline-offset-[0.08em] min-[810px]:text-[86px] min-[810px]:leading-[0.92] min-[1440px]:text-[136px] min-[1440px]:leading-[0.9]">
                        affiliations.
                    </span>
                </h2>

                <ul className="grid grid-cols-1 border-b border-[#0d0d0b]/15 min-[810px]:grid-cols-3">
                    {partnerships.map((p) => {
                        const logo = (
                            <span className="relative block h-12 w-44 min-[810px]:h-16 min-[810px]:w-56">
                                <Image
                                    src={p.imgUrl}
                                    alt={p.name}
                                    fill
                                    sizes="224px"
                                    className="object-contain opacity-60 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0"
                                />
                            </span>
                        );

                        return (
                            <li key={p.name} className="contents">
                                {p.href ? (
                                    <Link
                                        href={p.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={p.name}
                                        className={cell}
                                    >
                                        {logo}
                                    </Link>
                                ) : (
                                    <div className={cell}>{logo}</div>
                                )}
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
};

export default Partners;