import React from "react";
import Link from "next/link";
import {
    ArrowUpRight,
    CheckCircle2,
    Cookie,
    Eye,
    Globe,
    HelpCircle,
    Lock,
    Mail,
    MapPin,
    Phone,
    Scale,
    Shield,
    UserCheck,
} from "lucide-react";
import PageHero from "@/components/pages-hero";

export const metadata = {
    title: "Privacy Policy | Fruitfulness Travel",
    description:
        "Learn how Fruitfulness Travel collects, protects, and uses your personal data when planning bespoke safaris and journeys across East Africa.",
};

const sections = [
    {
        id: "introduction",
        title: "1. Introduction & Overview",
        icon: Shield,
        content: (
            <div className="space-y-4 text-sm leading-relaxed text-zinc-300">
                <p>
                    Fruitfulness Travel Limited (&ldquo;Fruitfulness Travel&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;)
                    is a premier bespoke safari and holiday tour operator headquartered in Nairobi, Kenya.
                    We are dedicated to crafting unforgettable journeys across East Africa while upholding the
                    highest standards of privacy and data security.
                </p>
                <p>
                    This Privacy Policy explains how we collect, store, use, and safeguard personal information when
                    you visit our website, submit tour enquiries, communicate with our safari specialists, or book
                    and experience any of our travel itineraries.
                </p>
                <p>
                    We operate in compliance with the <strong className="text-white">Kenya Data Protection Act, 2019</strong>,
                    the <strong className="text-white">General Data Protection Regulation (GDPR)</strong> for our European and
                    international travelers, and international best practices for data protection.
                </p>
            </div>
        ),
    },
    {
        id: "information-we-collect",
        title: "2. Information We Collect",
        icon: Eye,
        content: (
            <div className="space-y-4 text-sm leading-relaxed text-zinc-300">
                <p>
                    To design, coordinate, and operate tailored travel experiences, we collect various categories of personal data:
                </p>
                <div className="grid gap-3 pt-1">
                    <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                        <h4 className="font-semibold text-white">Identity & Contact Data</h4>
                        <p className="mt-1 text-xs text-zinc-400">
                            Full name, email address, telephone/WhatsApp number, residential country, nationality, passport details, and date of birth (required for conservation park permits and domestic flights).
                        </p>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                        <h4 className="font-semibold text-white">Travel & Safari Preferences</h4>
                        <p className="mt-1 text-xs text-zinc-400">
                            Preferred travel dates, party composition (adults and children), desired destinations, budget expectations, special celebration notes, and rooming preferences.
                        </p>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                        <h4 className="font-semibold text-white">Special Care & Health Data</h4>
                        <p className="mt-1 text-xs text-zinc-400">
                            Dietary requirements, allergies, mobility considerations, or relevant medical notices provided voluntarily to ensure your comfort, safety, and well-being on safari.
                        </p>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                        <h4 className="font-semibold text-white">Technical & Browsing Data</h4>
                        <p className="mt-1 text-xs text-zinc-400">
                            IP address, browser type, device information, operating system, pages visited, time spent on pages, and standard analytics cookies.
                        </p>
                    </div>
                </div>
            </div>
        ),
    },
    {
        id: "how-we-use-data",
        title: "3. How We Use Your Information",
        icon: UserCheck,
        content: (
            <div className="space-y-4 text-sm leading-relaxed text-zinc-300">
                <p>We process your data only for legitimate, transparent purposes, including:</p>
                <ul className="space-y-2.5">
                    {[
                        "Curating personalized itineraries, quotes, and travel proposals tailored to your desires.",
                        "Securing reservations with vetted safari lodges, luxury tented camps, domestic aviation carriers, and ground transport.",
                        "Obtaining mandatory national park, wildlife reserve, and conservation authority entry permits (e.g., KWS, Maasai Mara, Ngorongoro).",
                        "Providing 24/7 dedicated guest support before, during, and after your trip.",
                        "Accommodating dietary preferences, accessibility needs, and emergency medical logistics.",
                        "Complying with statutory accounting, tax, legal, and regulatory obligations in East Africa.",
                        "Sending curated travel inspiration or updates when you explicitly subscribe to our newsletters.",
                    ].map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-400" />
                            <span>{item}</span>
                        </li>
                    ))}
                </ul>
            </div>
        ),
    },
    {
        id: "disclosure-sharing",
        title: "4. Sharing & Disclosure of Information",
        icon: Globe,
        content: (
            <div className="space-y-4 text-sm leading-relaxed text-zinc-300">
                <p>
                    We <strong className="text-white">never</strong> sell, rent, or trade your personal data to third parties
                    for commercial marketing. We share information strictly on a need-to-know basis with trusted partners:
                </p>
                <div className="space-y-3">
                    <div className="border-l-2 border-emerald-500/50 pl-4">
                        <h5 className="font-medium text-white">Safari & Hospitality Partners</h5>
                        <p className="text-xs text-zinc-400">
                            Boutique lodges, wilderness camps, professional safari guides, and transfer providers who deliver your booked services.
                        </p>
                    </div>
                    <div className="border-l-2 border-emerald-500/50 pl-4">
                        <h5 className="font-medium text-white">Aviation & Transport Providers</h5>
                        <p className="text-xs text-zinc-400">
                            Domestic airlines, bush charter operators, and logistics teams requiring passenger manifests.
                        </p>
                    </div>
                    <div className="border-l-2 border-emerald-500/50 pl-4">
                        <h5 className="font-medium text-white">Conservation & Government Authorities</h5>
                        <p className="text-xs text-zinc-400">
                            Wildlife and immigration authorities (e.g., Kenya Wildlife Service, Mara Conservancy, Ngorongoro Conservation Area) for official visitor permits.
                        </p>
                    </div>
                </div>
            </div>
        ),
    },
    {
        id: "security-retention",
        title: "5. Data Security & Retention",
        icon: Lock,
        content: (
            <div className="space-y-4 text-sm leading-relaxed text-zinc-300">
                <p>
                    We implement robust organizational, technological, and physical measures to safeguard your personal data against
                    unauthorized access, loss, alteration, or disclosure. All sensitive transmissions are encrypted via SSL/TLS.
                </p>
                <p>
                    We retain your personal data only as long as necessary to fulfill the purposes for which it was gathered,
                    satisfy legal and accounting requirements, and address any potential disputes.
                </p>
            </div>
        ),
    },
    {
        id: "your-rights",
        title: "6. Your Legal Rights",
        icon: Scale,
        content: (
            <div className="space-y-4 text-sm leading-relaxed text-zinc-300">
                <p>Depending on your jurisdiction, you have statutory rights regarding your personal information:</p>
                <div className="grid gap-2 sm:grid-cols-2">
                    {[
                        { title: "Right to Access", desc: "Request a copy of the personal data we hold about you." },
                        { title: "Right to Rectification", desc: "Request corrections to any inaccurate or incomplete records." },
                        { title: "Right to Erasure", desc: "Request deletion of your data when no longer legally required." },
                        { title: "Right to Restrict Processing", desc: "Limit how we use your information under certain conditions." },
                        { title: "Right to Data Portability", desc: "Receive your personal data in a structured, machine-readable format." },
                        { title: "Right to Withdraw Consent", desc: "Opt-out of marketing communications at any time." },
                    ].map((right, idx) => (
                        <div key={idx} className="rounded-xl border border-white/10 bg-white/5 p-3.5">
                            <h5 className="text-xs font-semibold text-white">{right.title}</h5>
                            <p className="mt-1 text-xs text-zinc-400">{right.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        ),
    },
    {
        id: "cookies",
        title: "7. Cookies & Tracking Technologies",
        icon: Cookie,
        content: (
            <div className="space-y-4 text-sm leading-relaxed text-zinc-300">
                <p>
                    Our website uses cookies and related technologies to provide essential functionality, understand user navigation,
                    and enhance your overall browsing experience.
                </p>
                <p>
                    You can manage or disable non-essential cookies via your browser preferences. Please note that disabling certain
                    cookies may affect specific interactive features of our website.
                </p>
            </div>
        ),
    },
    {
        id: "contact-privacy",
        title: "8. Contact Us & Privacy Enquiries",
        icon: HelpCircle,
        content: (
            <div className="space-y-4 text-sm leading-relaxed text-zinc-300">
                <p>
                    If you have questions, requests, or concerns regarding this Privacy Policy or how your data is handled,
                    please connect with our Data Protection Team:
                </p>
                <div className="rounded-2xl border border-white/15 bg-white/5 p-5 text-xs text-zinc-300 space-y-3">
                    <div className="flex items-center gap-2.5">
                        <MapPin className="size-4 text-emerald-400 shrink-0" />
                        <span>Fruitfulness Travel Limited, Kenyatta Avenue / CBD, Nairobi, Kenya</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                        <Mail className="size-4 text-emerald-400 shrink-0" />
                        <a href="mailto:info@fruitfulnesstravel.com" className="text-white hover:underline">
                            info@fruitfulnesstravel.com
                        </a>
                    </div>
                    <div className="flex items-center gap-2.5">
                        <Phone className="size-4 text-emerald-400 shrink-0" />
                        <a href="tel:+254700000000" className="text-white hover:underline">
                            +254 700 000 000
                        </a>
                    </div>
                </div>
            </div>
        ),
    },
];

const Page = () => {
    return (
        <div>
            {/* Hero Section */}
            <div className="relative">
                <PageHero
                    title="Privacy Policy"
                    image="https://images.unsplash.com/photo-1586398205986-afd1e041db64?w=1200&auto=format&fit=crop&q=80"
                    statement="Your trust is the foundation of every journey we design."
                    meta={["Effective Date: November 2026", "Fruitfulness Travel Limited"]}
                    items={[
                        {
                            title: "Data Protection & Integrity",
                            text: "Committed to safeguarding guest privacy and personal information across all touchpoints.",
                        },
                        {
                            title: "Transparent Practices",
                            text: "Clear, upfront visibility into how your travel data is used for bookings and permits.",
                        },
                        {
                            title: "Global Compliance",
                            text: "Adhering strictly to Kenya Data Protection Act 2019 and international GDPR standards.",
                        },
                    ]}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/70 via-transparent to-black" />
            </div>

            {/* Policy Content Body */}
            <div className="bg-black py-20 text-zinc-200">
                <div className="container mx-auto px-4 md:px-8">
                    {/* Top Summary Card */}
                    <div className="mx-auto max-w-4xl rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.08] to-white/[0.02] p-6 md:p-8 backdrop-blur-md">
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                            <div>
                                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
                                    <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                    Active Policy
                                </span>
                                <h2 className="mt-2 text-2xl font-bold tracking-tight text-white md:text-3xl">
                                    Privacy & Data Protection Policy
                                </h2>
                                <p className="mt-1 text-xs text-zinc-400">
                                    Last Updated: November 2026 • Nairobi, Kenya
                                </p>
                            </div>
                            <Link
                                href="/enquire"
                                className="inline-flex items-center gap-1.5 self-start rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-black transition hover:bg-zinc-200"
                            >
                                Plan an itinerary
                                <ArrowUpRight className="size-3.5" />
                            </Link>
                        </div>
                        <p className="mt-4 border-t border-white/10 pt-4 text-xs leading-relaxed text-zinc-400 md:text-sm">
                            At Fruitfulness Travel, we respect your privacy. This policy outlines our standards regarding data collection,
                            usage, and security when you explore our destinations, request bespoke quotes, or book journeys with us.
                        </p>
                    </div>

                    {/* Policy Sections Grid */}
                    <div className="mx-auto mt-12 max-w-4xl space-y-8">
                        {sections.map((section) => {
                            const Icon = section.icon;
                            return (
                                <section
                                    key={section.id}
                                    id={section.id}
                                    className="rounded-3xl border border-white/10 bg-zinc-950/70 p-6 shadow-xl backdrop-blur-sm transition-colors hover:border-white/20 md:p-8"
                                >
                                    <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                                        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white">
                                            <Icon className="size-5 text-emerald-400" />
                                        </div>
                                        <h3 className="text-lg font-semibold tracking-tight text-white md:text-xl">
                                            {section.title}
                                        </h3>
                                    </div>
                                    <div className="mt-5">{section.content}</div>
                                </section>
                            );
                        })}
                    </div>

                    {/* Bottom CTA / Help Box */}
                    <div className="mx-auto mt-16 max-w-4xl rounded-3xl border border-emerald-500/20 bg-emerald-950/20 p-8 text-center backdrop-blur-sm">
                        <h3 className="text-xl font-semibold text-white">Have questions about your data?</h3>
                        <p className="mx-auto mt-2 max-w-xl text-xs text-zinc-300 md:text-sm">
                            Our team is here to assist with any data protection queries, itinerary updates, or consent adjustments.
                        </p>
                        <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
                            <Link
                                href="/contact"
                                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-semibold text-black transition hover:bg-zinc-200"
                            >
                                Contact our team
                                <ArrowUpRight className="size-4" />
                            </Link>
                            <a
                                href="mailto:info@fruitfulnesstravel.com"
                                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-xs font-semibold text-white transition hover:bg-white/10"
                            >
                                <Mail className="size-4" />
                                Email Data Protection Officer
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Page;
