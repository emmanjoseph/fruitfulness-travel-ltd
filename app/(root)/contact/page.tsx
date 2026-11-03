import React from "react";
import { ArrowUpRight, Clock, Mail, MapPin, Navigation, Phone } from "lucide-react";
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

// swap in your real office coordinates
const OFFICE: [number, number] = [-1.2809163118874876, 36.81589364895217];
const GOOGLE_MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${OFFICE[0]},${OFFICE[1]}`;

const Page = () => {
    return (
        <div>
            <div className="relative">
                <PageHero
                    title="Contact us"
                    image="https://images.unsplash.com/photo-1786708949981-2916772e8a59?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
                    statement="We'd love to hear from you! Whether you have a question, a suggestion, or just want to say hello, we're here to help."
                    items={[
                        { title: "Local guides", text: "Journeys led by people who grew up on the land you're exploring." },
                        { title: "Built around you", text: "Your pace, your style, your budget, with no cookie-cutter itineraries." },
                        { title: "Small groups", text: "More time with the wildlife and the culture, less time in a queue." },
                    ]}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black via-transparent" />
            </div>
            <div className="bg-black py-2">
                <div className="px-2 grid grid-cols-1 gap-10 text-gray-200 md:gap-16">

                    {/* map with faded edges and location details */}
                    <div className="relative">
                        <div
                            className="relative overflow-hidden rounded-2xl border border-white/10"
                            style={{
                                maskImage: "linear-gradient(to bottom, transparent 0%, black 12%, black 88%, transparent 100%)",
                                WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 12%, black 88%, transparent 100%)",
                            }}
                        >
                            <Map center={OFFICE} zoom={15} className="h-full w-full h-[400px] md:min-h-[520px]">
                                <MapTileLayer
                                    vectorStyleUrl="https://tiles.openfreemap.org/styles/dark"
                                    darkVectorStyleUrl="https://tiles.openfreemap.org/styles/dark"
                                    rasterUrl="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                                />
                                <MapZoomControl position="bottom-4 right-4" />
                                <MapFullscreenControl position="top-4 right-4" />
                                <MapLocateControl position="bottom-4 right-16" />
                                
                                <MapMarker position={OFFICE}>
                                    <MapTooltip side="top">
                                        Fruitfulness Travel HQ
                                    </MapTooltip>
                                    <MapPopup className="w-80 rounded-xl border border-border/40 bg-zinc-950 p-4 text-zinc-100 shadow-2xl">
                                        <div className="space-y-3">
                                            <div>
                                                <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-400">
                                                    <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                                    Main Operations Office
                                                </div>
                                                <h3 className="mt-1.5 text-base font-semibold text-white">Fruitfulness Travel HQ</h3>
                                                <p className="text-xs text-zinc-400">Nairobi City Centre, Kenya</p>
                                            </div>

                                            <div className="space-y-1.5 text-xs text-zinc-300">
                                                <div className="flex items-center gap-2">
                                                    <Clock className="size-3.5 text-zinc-400 shrink-0" />
                                                    <span>Mon – Sat: 8:00 AM – 6:00 PM (EAT)</span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <Phone className="size-3.5 text-zinc-400 shrink-0" />
                                                    <span>+254 700 000 000</span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <Mail className="size-3.5 text-zinc-400 shrink-0" />
                                                    <span>info@fruitfulnesstravel.com</span>
                                                </div>
                                            </div>

                                            <div className="pt-2 border-t border-zinc-800">
                                                <a
                                                    href={GOOGLE_MAPS_URL}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-white px-3 py-2 text-xs font-medium text-black transition hover:bg-zinc-200"
                                                >
                                                    <Navigation className="size-3.5" />
                                                    Get Directions
                                                    <ArrowUpRight className="size-3.5" />
                                                </a>
                                            </div>
                                        </div>
                                    </MapPopup>
                                </MapMarker>
                            </Map>
                        </div>

                        {/* Floating office detail card overlay on map */}
                        <div className="pointer-events-none absolute bottom-8 left-4 right-4 z-10 sm:right-auto sm:left-8">
                            <div className="pointer-events-auto max-w-sm rounded-2xl border border-white/10 bg-black/75 p-4 backdrop-blur-md shadow-2xl">
                                <div className="flex items-start justify-between gap-3">
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <span className="relative flex size-2">
                                                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                                                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                                            </span>
                                            <span className="text-xs font-medium uppercase tracking-wider text-emerald-400">Headquarters</span>
                                        </div>
                                        <h4 className="mt-1 text-sm font-semibold text-white">Fruitfulness Travel</h4>
                                        <p className="text-xs text-white/60">Kenyatta Avenue / CBD, Nairobi</p>
                                    </div>
                                    <a
                                        href={GOOGLE_MAPS_URL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex size-8 items-center justify-center rounded-lg border border-white/10 bg-white/10 text-white transition hover:bg-white/20 hover:text-white"
                                        title="Open in Google Maps"
                                    >
                                        <ArrowUpRight className="size-4" />
                                    </a>
                                </div>
                                <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3 text-[11px] text-white/70">
                                    <span className="flex items-center gap-1.5">
                                        <MapPin className="size-3 text-white/40" />
                                        1.2809° S, 36.8159° E
                                    </span>
                                    <span className="text-white/40">Mon–Sat 08:00–18:00</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* contact form */}
                    <div className={'py-10 container mx-auto space-y-4'}>
                        <h2 className="text-xl font-semibold tracking-tight text-white">
                            Talk to us
                        </h2>
                       <ContactForm/>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default Page;