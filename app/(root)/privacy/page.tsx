import React from "react";
import { ArrowUpRight, Check } from "lucide-react";
import PageHero from "@/components/pages-hero";
import { HeroButton } from "@/components/sections/tour-detail-hero";

export const metadata = {
    title: "Privacy Policy | Fruitfulness Travel",
    description:
        "Learn how Fruitfulness Travel collects, protects, and uses your personal data when planning bespoke safaris and journeys across East Africa.",
};


const fDisplay = "font-[family-name:var(--font-display)]";
const fSerif = "font-[family-name:var(--font-serif)]";
const fSans = "font-[family-name:var(--font-sans)]";
const fMono = "font-[family-name:var(--font-mono)]";

const hairline = "border-[rgba(239,236,228,0.16)]";
const caption = `${fMono} text-xs font-medium uppercase tracking-[0.04em] text-[rgba(239,236,228,0.6)]`;

const P = ({ children }: { children: React.ReactNode }) => (
    <p className={`${fSans} text-[15px] leading-relaxed text-[rgba(239,236,228,0.72)]`}>{children}</p>
);
const S = ({ children }: { children: React.ReactNode }) => (
    <strong className="font-medium text-[#EFECE4]">{children}</strong>
);
const H4 = ({ children }: { children: React.ReactNode }) => (
    <h4 className={`${fSerif} text-[24px] leading-[1.1] tracking-[-0.01em]`}>{children}</h4>
);

const dataCategories = [
    {
        title: "Identity & Contact Data",
        desc: "Full name, email address, telephone/WhatsApp number, residential country, nationality, passport details, and date of birth (required for conservation park permits and domestic flights).",
    },
    {
        title: "Travel & Safari Preferences",
        desc: "Preferred travel dates, party composition (adults and children), desired destinations, budget expectations, special celebration notes, and rooming preferences.",
    },
    {
        title: "Special Care & Health Data",
        desc: "Dietary requirements, allergies, mobility considerations, or relevant medical notices provided voluntarily to ensure your comfort, safety, and well-being on safari.",
    },
    {
        title: "Technical & Browsing Data",
        desc: "IP address, browser type, device information, operating system, pages visited, time spent on pages, and standard analytics cookies.",
    },
];

const uses = [
    "Curating personalized tours, quotes, and travel proposals tailored to your desires.",
    "Securing reservations with vetted safari lodges, luxury tented camps, domestic aviation carriers, and ground transport.",
    "Obtaining mandatory national park, wildlife reserve, and conservation authority entry permits (e.g., KWS, Maasai Mara, Ngorongoro).",
    "Providing 24/7 dedicated guest support before, during, and after your trip.",
    "Accommodating dietary preferences, accessibility needs, and emergency medical logistics.",
    "Complying with statutory accounting, tax, legal, and regulatory obligations in East Africa.",
    "Sending curated travel inspiration or updates when you explicitly subscribe to our newsletters.",
];

const sharing = [
    {
        title: "Safari & Hospitality Partners",
        desc: "Boutique lodges, wilderness camps, professional safari guides, and transfer providers who deliver your booked services.",
    },
    {
        title: "Aviation & Transport Providers",
        desc: "Domestic airlines, bush charter operators, and logistics teams requiring passenger manifests.",
    },
    {
        title: "Conservation & Government Authorities",
        desc: "Wildlife and immigration authorities (e.g., Kenya Wildlife Service, Mara Conservancy, Ngorongoro Conservation Area) for official visitor permits.",
    },
];

const rights = [
    { title: "Right to Access", desc: "Request a copy of the personal data we hold about you." },
    { title: "Right to Rectification", desc: "Request corrections to any inaccurate or incomplete records." },
    { title: "Right to Erasure", desc: "Request deletion of your data when no longer legally required." },
    { title: "Right to Restrict Processing", desc: "Limit how we use your information under certain conditions." },
    { title: "Right to Data Portability", desc: "Receive your personal data in a structured, machine-readable format." },
    { title: "Right to Withdraw Consent", desc: "Opt-out of marketing communications at any time." },
];

const contact = [
    { label: "Address", value: "Fruitfulness Travel Limited, Kenyatta Avenue / CBD, Nairobi, Kenya" },
    { label: "Email", value: "info@fruitfulnesstravel.com", href: "mailto:info@fruitfulnesstravel.com" },
    { label: "Phone", value: "+254 700 000 000", href: "tel:+254700000000" },
];

const sections = [
    {
        id: "introduction",
        title: "Introduction & Overview",
        content: (
            <div className="space-y-4">
                <P>
                    Fruitfulness Travel Limited (&ldquo;Fruitfulness Travel&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, or
                    &ldquo;our&rdquo;) is a premier bespoke safari and holiday tour operator headquartered in Nairobi,
                    Kenya. We are dedicated to crafting unforgettable journeys across East Africa while upholding the
                    highest standards of privacy and data security.
                </P>
                <P>
                    This Privacy Policy explains how we collect, store, use, and safeguard personal information when
                    you visit our website, submit tour enquiries, communicate with our safari specialists, or book
                    and experience any of our travel itineraries.
                </P>
                <P>
                    We operate in compliance with the <S>Kenya Data Protection Act, 2019</S>, the{" "}
                    <S>General Data Protection Regulation (GDPR)</S> for our European and international travelers, and
                    international best practices for data protection.
                </P>
            </div>
        ),
    },
    {
        id: "information-we-collect",
        title: "Information We Collect",
        content: (
            <div className="space-y-6">
                <P>
                    To design, coordinate, and operate tailored travel experiences, we collect various categories of
                    personal data:
                </P>
                <div className="grid gap-3 sm:grid-cols-2">
                    {dataCategories.map((c) => (
                        <div key={c.title} className={`space-y-3 rounded-[4px] border ${hairline} p-6`}>
                            <H4>{c.title}</H4>
                            <P>{c.desc}</P>
                        </div>
                    ))}
                </div>
            </div>
        ),
    },
    {
        id: "how-we-use-data",
        title: "How We Use Your Information",
        content: (
            <div className="space-y-6">
                <P>We process your data only for legitimate, transparent purposes, including:</P>
                <ul>
                    {uses.map((item) => (
                        <li key={item} className={`flex gap-3 border-t ${hairline} py-3.5 last:border-b`}>
                            <Check size={16} className="mt-1 shrink-0 text-[#FF3D17]" />
                            <P>{item}</P>
                        </li>
                    ))}
                </ul>
            </div>
        ),
    },
    {
        id: "disclosure-sharing",
        title: "Sharing & Disclosure of Information",
        content: (
            <div className="space-y-6">
                <P>
                    We <S>never</S> sell, rent, or trade your personal data to third parties for commercial marketing.
                    We share information strictly on a need-to-know basis with trusted partners:
                </P>
                <div className="space-y-6">
                    {sharing.map((s) => (
                        <div key={s.title} className="space-y-2 border-l-2 border-[#FF3D17] pl-5">
                            <H4>{s.title}</H4>
                            <P>{s.desc}</P>
                        </div>
                    ))}
                </div>
            </div>
        ),
    },
    {
        id: "security-retention",
        title: "Data Security & Retention",
        content: (
            <div className="space-y-4">
                <P>
                    We implement robust organizational, technological, and physical measures to safeguard your personal
                    data against unauthorized access, loss, alteration, or disclosure. All sensitive transmissions are
                    encrypted via SSL/TLS.
                </P>
                <P>
                    We retain your personal data only as long as necessary to fulfill the purposes for which it was
                    gathered, satisfy legal and accounting requirements, and address any potential disputes.
                </P>
            </div>
        ),
    },
    {
        id: "your-rights",
        title: "Your Legal Rights",
        content: (
            <div className="space-y-6">
                <P>Depending on your jurisdiction, you have statutory rights regarding your personal information:</P>
                <div className="grid gap-3 sm:grid-cols-2">
                    {rights.map((r, n) => (
                        <div
                            key={r.title}
                            className={`group space-y-3 rounded-[4px] border ${hairline} p-6 transition-colors hover:border-[#FF3D17]`}
                        >
                            <span className={`${fMono} text-xs font-medium tracking-[0.04em] text-[#FF3D17]`}>
                                R{n + 1}
                            </span>
                            <H4>{r.title}</H4>
                            <P>{r.desc}</P>
                        </div>
                    ))}
                </div>
            </div>
        ),
    },
    {
        id: "cookies",
        title: "Cookies & Tracking Technologies",
        content: (
            <div className="space-y-4">
                <P>
                    Our website uses cookies and related technologies to provide essential functionality, understand
                    user navigation, and enhance your overall browsing experience.
                </P>
                <P>
                    You can manage or disable non-essential cookies via your browser preferences. Please note that
                    disabling certain cookies may affect specific interactive features of our website.
                </P>
            </div>
        ),
    },
    {
        id: "contact-privacy",
        title: "Contact Us & Privacy Enquiries",
        content: (
            <div className="space-y-6">
                <P>
                    If you have questions, requests, or concerns regarding this Privacy Policy or how your data is
                    handled, please connect with our Data Protection Team:
                </P>
                <dl>
                    {contact.map((c) => (
                        <div
                            key={c.label}
                            className={`grid gap-1 border-t ${hairline} py-4 last:border-b sm:grid-cols-[120px_1fr] sm:gap-6`}
                        >
                            <dt className={caption}>{c.label}</dt>
                            <dd className={`${fSans} text-[17px]`}>
                                {c.href ? (
                                    <a href={c.href} className="transition-colors hover:text-[#FF3D17]">
                                        {c.value}
                                    </a>
                                ) : (
                                    c.value
                                )}
                            </dd>
                        </div>
                    ))}
                </dl>
            </div>
        ),
    },
];

const Page = () => {
    return (
        <div className="bg-[#0D0D0B] text-[#EFECE4]">
            <PageHero
                title="Privacy Policy"
                image="https://images.unsplash.com/photo-1774898989484-0b9becf69efb?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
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

            <div className="container mx-auto px-5 py-[65px] md:px-10 md:py-[90px] lg:px-20">
                {/* intro */}
                <div className="grid gap-10 pb-[65px] md:pb-[90px] lg:grid-cols-[1fr_2fr] lg:gap-12">
                    <div className="space-y-4">
                        <span className={`${fMono} inline-flex items-center gap-2 rounded-[40px] border ${hairline} px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.04em] text-[rgba(239,236,228,0.6)]`}>
                            <span className="size-1.5 rounded-full bg-[#FF3D17]" />
                            Active policy
                        </span>
                        <p className={caption}>Last updated November 2026 · Nairobi, Kenya</p>
                    </div>
                    <div className="space-y-8">
                        <h2 className={`${fSerif} text-[36px] leading-[1.05] tracking-[-0.01em] md:text-[64px]`}>
                            Privacy &amp; data protection policy
                        </h2>
                        <P>
                            At Fruitfulness Travel, we respect your privacy. This policy outlines our standards
                            regarding data collection, usage, and security when you explore our destinations, request
                            bespoke quotes, or book journeys with us.
                        </P>
                        <HeroButton href="/enquire" variant="accent">
                            Plan an itinerary <ArrowUpRight size={16} className="ml-1" />
                        </HeroButton>
                    </div>
                </div>

                {/* contents + sections */}
                <div className="grid gap-12 lg:grid-cols-[1fr_2fr]">
                    <aside className="lg:sticky lg:top-24 lg:self-start">
                        <p className={`${caption} mb-4`}>(Contents)</p>
                        <nav aria-label="Privacy policy contents">
                            <ol>
                                {sections.map((s, n) => (
                                    <li key={s.id}>
                                        <a
                                            href={`#${s.id}`}
                                            className={`flex items-baseline gap-3 border-t ${hairline} py-2.5 text-[rgba(239,236,228,0.6)] transition-colors hover:text-[#EFECE4]`}
                                        >
                                            <span className={`${fMono} text-xs tabular-nums text-[#FF3D17]`}>
                                                {String(n + 1).padStart(2, "0")}
                                            </span>
                                            <span className={`${fSans} text-sm`}>{s.title}</span>
                                        </a>
                                    </li>
                                ))}
                            </ol>
                        </nav>
                    </aside>

                    <div>
                        {sections.map((section, n) => (
                            <section
                                key={section.id}
                                id={section.id}
                                className={`scroll-mt-24 border-t ${hairline} py-10 first:border-t-0 first:pt-0`}
                            >
                                <div className="mb-6 flex items-baseline gap-4">
                                    <span className={`${fDisplay} text-[44px] font-black leading-none text-[#FF3D17]`}>
                                        {String(n + 1).padStart(2, "0")}
                                    </span>
                                    <h3 className={`${fSerif} text-[30px] leading-[1.05] tracking-[-0.01em] md:text-[40px]`}>
                                        {section.title}
                                    </h3>
                                </div>
                                {section.content}
                            </section>
                        ))}
                    </div>
                </div>

                {/* closing CTA */}
                <div className={`mt-[65px] border-t ${hairline} pt-[65px] md:mt-[90px] md:pt-[90px]`}>
                    <h3 className={`${fDisplay} text-[clamp(56px,11vw,176px)] font-black uppercase leading-[0.86] tracking-[-0.01em]`}>
                        Questions{" "}
                        <span className={`${fSerif} text-[1.08em] font-normal normal-case text-[#FF3D17]`}>
                            about your data?
                        </span>
                    </h3>
                    <div className="mt-8 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
                        <p className={`${fSans} max-w-xl text-[17px] leading-normal text-[rgba(239,236,228,0.72)]`}>
                            Our team is here to assist with any data protection queries, itinerary updates, or consent
                            adjustments.
                        </p>
                        <div className="flex flex-wrap items-center gap-3">
                            <HeroButton href="/contact" variant="accent">
                                Contact our team <ArrowUpRight size={16} className="ml-1" />
                            </HeroButton>
                            <HeroButton href="mailto:info@fruitfulnesstravel.com" variant="light">
                                Email Data Protection Officer
                            </HeroButton>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Page;