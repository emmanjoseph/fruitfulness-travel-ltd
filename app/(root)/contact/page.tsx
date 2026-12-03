import React from "react";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/pages-hero";
import ContactForm from "@/components/contact-form";
import {
    Map,
    MapFullscreenControl,
    MapLocateControl,
    MapMarker,
    MapPopup,
    MapTileLayer,
    MapTooltip,
    MapZoomControl,
} from "@/components/ui/map";
import { display, serif, sans, mono } from "@/lib/fonts";

// swap in your real office coordinates
const OFFICE: [number, number] = [-1.2809163118874876, 36.81589364895217];
const GOOGLE_MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${OFFICE[0]},${OFFICE[1]}`;

const label =
    "font-[family-name:var(--font-mono)] text-xs font-medium uppercase leading-[1.4] tracking-[0.04em]";
const link =
    "font-[family-name:var(--font-sans)] text-[17px] font-medium leading-[1.3] tracking-[-0.01em] text-[#efece4] transition-colors hover:text-[#ff3d17]";

const details = [
    { title: "Office", lines: ["Kenyatta Avenue / CBD", "Nairobi, Kenya"] },
    { title: "Hours", lines: ["Mon – Sat", "8:00 AM – 6:00 PM (EAT)"] },
];

const Page = () => {
    return (
        <div>
            <div className="relative">
                <PageHero
                    title="Get in Touch"
                    image="https://images.unsplash.com/photo-1520299607509-dcd935f9a839?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
                    statement="Have a question or planning your next adventure? Our team is here to help you every step of the way. Let's start a conversation."
                    items={[
                        {
                            title: "Plan Your Trip",
                            text: "Tell us where you'd like to go, and we'll help you create a journey that suits your interests.",
                        },
                        {
                            title: "Get Expert Advice",
                            text: "Need help choosing a destination, experience, or travel package? We're happy to guide you.",
                        },
                        {
                            title: "We're Here to Help",
                            text: "Reach out with questions, special requests, or feedback. We'd love to hear from you.",
                        },
                    ]}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black via-transparent" />
            </div>

            <div
                className={`${display.variable} ${serif.variable} ${sans.variable} ${mono.variable} bg-[#0d0d0b] text-[#efece4]`}
            >
                {/* (01) Talk to us */}
                <section>
                    <div className="mx-auto flex max-w-[1440px] flex-col gap-7 px-5 pb-16 pt-14 min-[810px]:gap-10 min-[810px]:px-8 min-[810px]:pb-[90px] min-[810px]:pt-[72px] min-[1440px]:gap-14 min-[1440px]:px-10 min-[1440px]:pb-[120px] min-[1440px]:pt-[90px]">
                        <p className={`${label} text-[#efece4]/60`}>(01) — Get in touch</p>

                        <h2 className="font-[family-name:var(--font-display)] text-[46px] font-black uppercase leading-[0.95] tracking-[-0.01em] min-[810px]:text-[82px] min-[810px]:leading-[0.9] min-[1440px]:text-[132px] min-[1440px]:leading-[0.88]">
                            Talk to{" "}
                            <span className="font-[family-name:var(--font-serif)] text-[48px] font-normal normal-case italic leading-[0.95] text-[#ff3d17] underline decoration-[0.04em] underline-offset-[0.08em] min-[810px]:text-[86px] min-[810px]:leading-[0.92] min-[1440px]:text-[136px] min-[1440px]:leading-[0.9]">
                                us.
                            </span>
                        </h2>

                        <div className="grid gap-12 min-[810px]:grid-cols-[5fr_7fr] min-[810px]:gap-8 min-[1440px]:gap-24">
                            {/* Details */}
                            <div className="grid grid-cols-2 content-start gap-x-6 gap-y-9 min-[810px]:self-start">
                                {details.map((d) => (
                                    <div key={d.title} className="flex flex-col gap-3">
                                        <h3 className={`${label} text-[#efece4]/60`}>{d.title}</h3>
                                        <p className="font-[family-name:var(--font-sans)] text-[17px] leading-[1.4] text-[#efece4]">
                                            {d.lines.map((l) => (
                                                <span key={l} className="block">
                                                    {l}
                                                </span>
                                            ))}
                                        </p>
                                    </div>
                                ))}

                                <div className="flex flex-col gap-3">
                                    <h3 className={`${label} text-[#efece4]/60`}>Phone</h3>
                                    <a href="tel:+254700000000" className={link}>
                                        +254 700 000 000
                                    </a>
                                </div>

                                <div className="flex flex-col gap-3">
                                    <h3 className={`${label} text-[#efece4]/60`}>Email</h3>
                                    <a
                                        href="mailto:info@fruitfulnesstravel.com"
                                        className={`${link} break-all`}
                                    >
                                        info@fruitfulnesstravel.com
                                    </a>
                                </div>

                                <div className="col-span-2">
                                    <a
                                        href={GOOGLE_MAPS_URL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1 border-b border-[#efece4]/50 pb-0.5 font-[family-name:var(--font-sans)] text-base font-medium leading-[1.3] tracking-[-0.01em] transition-colors hover:border-[#efece4]"
                                    >
                                        Get directions <ArrowUpRight className="size-4" />
                                    </a>
                                </div>
                            </div>

                            {/* Form */}
                            <div className="rounded-[4px] bg-[#22211e] p-5 min-[810px]:p-8 min-[1440px]:p-12">
                                <ContactForm />
                            </div>
                        </div>
                    </div>
                </section>

                {/* (02) Visit us */}
                <section className="border-t border-[#efece4]/15">
                    <div className="mx-auto flex max-w-[1440px] flex-col gap-7 px-5 pb-16 pt-10 min-[810px]:gap-10 min-[810px]:px-8 min-[810px]:pb-[90px] min-[810px]:pt-12 min-[1440px]:px-10 min-[1440px]:pb-[120px]">
                        <div className="flex items-end justify-between gap-6">
                            <p className={`${label} text-[#efece4]/60`}>(02) — Visit us</p>
                            <p className={`${label} text-[#efece4]/60`}>1.2809° S, 36.8159° E</p>
                        </div>

                        <div className="relative">
                            <div className="relative overflow-hidden rounded-[4px] border border-[#efece4]/15">
                                <Map center={OFFICE} zoom={15} className="h-[420px] w-full min-[810px]:h-[560px]">
                                    <MapTileLayer
                                        vectorStyleUrl="https://tiles.openfreemap.org/styles/dark"
                                        darkVectorStyleUrl="https://tiles.openfreemap.org/styles/dark"
                                        rasterUrl="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                                    />
                                    <MapZoomControl position="bottom-4 right-4" />
                                    <MapFullscreenControl position="top-4 right-4" />
                                    <MapLocateControl position="bottom-4 right-16" />

                                    <MapMarker position={OFFICE}>
                                        <MapTooltip side="top">Fruitfulness Travel HQ</MapTooltip>
                                        <MapPopup className="w-80 rounded-[4px] border border-[#efece4]/15 bg-[#0d0d0b] p-5 text-[#efece4] shadow-2xl">
                                            <div className="flex flex-col gap-4">
                                                <div className="flex flex-col gap-2">
                                                    <p className={`${label} flex items-center gap-2 text-[#ff3d17]`}>
                                                        <span className="size-1.5 animate-pulse rounded-full bg-[#ff3d17]" />
                                                        Main operations office
                                                    </p>
                                                    <h3 className="font-[family-name:var(--font-serif)] text-[30px] leading-[1.05] tracking-[-0.01em]">
                                                        Fruitfulness Travel HQ
                                                    </h3>
                                                    <p className={`${label} text-[#efece4]/60`}>
                                                        Nairobi City Centre, Kenya
                                                    </p>
                                                </div>

                                                <ul className="flex flex-col gap-1 border-t border-[#efece4]/15 pt-4 font-[family-name:var(--font-sans)] text-sm text-[#efece4]/80">
                                                    <li>Mon – Sat: 8:00 AM – 6:00 PM (EAT)</li>
                                                    <li>+254 700 000 000</li>
                                                    <li>info@fruitfulnesstravel.com</li>
                                                </ul>

                                                <a
                                                    href={GOOGLE_MAPS_URL}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#efece4] font-[family-name:var(--font-sans)] text-sm font-medium text-[#0d0d0b] transition-colors hover:bg-white"
                                                >
                                                    Get directions <ArrowUpRight className="size-4" />
                                                </a>
                                            </div>
                                        </MapPopup>
                                    </MapMarker>
                                </Map>
                            </div>

                            {/* Floating office card */}
                            <div className="pointer-events-none absolute bottom-4 left-4 right-4 z-10 min-[810px]:bottom-6 min-[810px]:left-6 min-[810px]:right-auto">
                                <div className="pointer-events-auto flex max-w-sm items-start justify-between gap-4 rounded-[4px] border border-[#efece4]/15 bg-[#0d0d0b]/85 p-4 backdrop-blur-md">
                                    <div className="flex flex-col gap-1.5">
                                        <p className={`${label} flex items-center gap-2 text-[#ff3d17]`}>
                                            <span className="relative flex size-2">
                                                <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#ff3d17] opacity-75" />
                                                <span className="relative inline-flex size-2 rounded-full bg-[#ff3d17]" />
                                            </span>
                                            Headquarters
                                        </p>
                                        <h4 className="font-[family-name:var(--font-serif)] text-[26px] leading-[1.05] tracking-[-0.01em]">
                                            Fruitfulness Travel
                                        </h4>
                                        <p className={`${label} text-[#efece4]/60`}>
                                            Kenyatta Avenue / CBD, Nairobi
                                        </p>
                                    </div>
                                    <a
                                        href={GOOGLE_MAPS_URL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        title="Open in Google Maps"
                                        className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-[#efece4] text-[#0d0d0b] transition-colors hover:bg-white"
                                    >
                                        <ArrowUpRight className="size-4" />
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default Page;