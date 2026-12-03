import React from "react";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/pages-hero";
import { HeroButton } from "@/components/sections/tour-detail-hero";

export const metadata = {
    title: "Terms & Conditions | Fruitfulness Travel",
    description:
        "Review Fruitfulness Travel Limited's booking terms, payment rules, cancellation policy, travel document requirements, and liability details.",
};

/* Louver theme (dark)
   Background #0D0D0B · Foreground #EFECE4 · Accent #FF3D17 · Hairline rgba(239,236,228,.16)
   Fonts from lib/fonts.ts variables. Radius 4px cards, 40px pills. */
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

const cancellationTiers = [
    { period: "No show", fee: "100%" },
    { period: "1–7 days before departure", fee: "75%" },
    { period: "7–14 days before departure", fee: "50%" },
    { period: "Above 14 days before departure", fee: "25%" },
];

const contact = [
    { label: "Address", value: "Viewpark Towers 17th floor, 100-102, Nairobi, Kenya" },
    { label: "Email", value: "info@fruitfulnesstravel.co.ke", href: "mailto:info@fruitfulnesstravel.co.ke" },
    { label: "Phone", value: "+254 769 322 991", href: "tel:+254769322991" },
];

const termsSections = [
    {
        id: "website-terms",
        title: "Website Terms and Conditions",
        content: (
            <div className="space-y-4">
                <P>
                    Although Fruitfulness Travel Limited endeavors to provide accurate, up to date and truthful
                    information on this site, neither Fruitfulness Travel Limited nor any of its employees, agents
                    and associates make any representations or give any warranties, whether expressly, tacitly or
                    implied, as to the operations of the website, the information, content, materials, and products
                    included. Fruitfulness Travel Limited, its employees, agents and associates will not be liable
                    for any damage of whatsoever nature arising or resulting from the use of or inability to use
                    the site.
                </P>
                <P>
                    Fruitfulness Travel Limited will treat all personal information you give us as strictly
                    confidential and no personal information will be made available to third parties, unless
                    obligated to do so by law or legal process.
                </P>
            </div>
        ),
    },
    {
        id: "booking",
        title: "Booking",
        content: (
            <div className="space-y-4">
                <P>
                    In order to make your booking, please make sure that you have the correct names, nationality
                    and date of birth of all the travelers as per their passport. If a hotel is fully booked,
                    Fruitfulness Travel Limited will try to offer you an alternative property of similar standard
                    and location.
                </P>
                <P>A booking is binding for both the customer and travel agency once the deposit has been paid.</P>
            </div>
        ),
    },
    {
        id: "payment",
        title: "Condition of Payment",
        content: (
            <div className="space-y-6">
                <P>
                    The following rules apply unless other conditions are stipulated in the tour itinerary or
                    practical information relating to the specific tour on our website.
                </P>
                <div className="grid gap-3 sm:grid-cols-2">
                    <div className={`space-y-3 rounded-[4px] border ${hairline} p-6`}>
                        <p className={caption}>(Peak season deposit)</p>
                        <p className={`${fDisplay} text-[72px] font-black leading-[0.85] text-[#FF3D17]`}>50%</p>
                        <P>
                            A <S>mandatory deposit</S> based on the total value of the respective booking is payable{" "}
                            <S>7 days</S> after receiving the consent to proceed.
                        </P>
                    </div>
                    <div className={`space-y-3 rounded-[4px] border ${hairline} p-6`}>
                        <p className={caption}>(Balance of payment)</p>
                        <p className={`${fDisplay} text-[72px] font-black uppercase leading-[0.85]`}>
                            60 <span className="text-[32px]">days</span>
                        </p>
                        <P>
                            To be paid strictly <S>60 days before arrival</S>. All vouchers and confirmations will be
                            sent once fully paid.
                        </P>
                    </div>
                </div>
            </div>
        ),
    },
    {
        id: "safari-orientation",
        title: "Safari Orientation",
        content: (
            <P>
                Unless the safari is private, clients will share the safari facilities with others. Clients are
                therefore advised to be good-natured and enjoy being with others. Be prepared to encounter customs
                and habits which may be different from your own — this forms part of the adventure.
            </P>
        ),
    },
    {
        id: "itinerary-changes",
        title: "Changes in Itinerary",
        content: (
            <P>
                The sequence of itineraries is normally adhered to but the company reserves the right to make
                alterations occasioned by weather, road works, high season congestion or any other unforeseen
                circumstances. Any alterations by the client to the agreed itineraries should be done in the
                office. The company shall not be held liable for any complaint arising out of changes made between
                the client and the safari guide outside the office.
            </P>
        ),
    },
    {
        id: "cancellation-customer",
        title: "Cancellation by the Customer",
        content: (
            <div className="space-y-6">
                <P>In case a booking is cancelled, the following cancellation fees shall apply:</P>
                <ul>
                    {cancellationTiers.map((tier) => (
                        <li key={tier.period} className={`border-t ${hairline} py-4 last:border-b`}>
                            <div className="flex items-baseline justify-between gap-4">
                                <span className={`${fSans} text-base`}>{tier.period}</span>
                                <span className={`${fDisplay} text-[32px] font-black leading-none`}>{tier.fee}</span>
                            </div>
                            {/* the bar shows how much of the booking is forfeited */}
                            <div className="mt-3 h-1.5 w-full rounded-full bg-[rgba(239,236,228,0.12)]">
                                <div className="h-full rounded-full bg-[#FF3D17]" style={{ width: tier.fee }} />
                            </div>
                        </li>
                    ))}
                </ul>
                <div className="border-l-2 border-[#FF3D17] py-1 pl-4">
                    <P>
                        <S>Note:</S> During peak season (July–September), a 100% non-refundable fee applies for
                        accommodation costs.
                    </P>
                </div>
            </div>
        ),
    },
    {
        id: "cancellation-agency",
        title: "Cancellation by Travel Agency",
        content: (
            <P>
                In the unlikely event that Fruitfulness Travel Limited has to cancel a tour or service for any
                reason, we will try to offer an alternative arrangement; otherwise you will receive a full refund.
                We will inform you of any cancellations at the earliest possible convenience and at the latest 14
                days before commencement of the tour. The tour may also be cancelled due to force majeure
                circumstances beyond our control. In such cases customers will be refunded but will not be able to
                claim any extra expenses.
            </P>
        ),
    },
    {
        id: "travel-documents",
        title: "Travel Documents",
        content: (
            <P>
                If travel documents other than an invoice are required, these will be emailed or posted to the
                booking party upon receipt of full payment. Additional travel documents could include detailed
                flight schedules, vouchers and an itinerary that includes pre-booked services for your destination.
            </P>
        ),
    },
    {
        id: "passports-visas",
        title: "Passports and Visas",
        content: (
            <P>
                Unless otherwise specified, obtaining a passport and visa for entry to the country or countries in
                which the tour takes place is the responsibility of the traveler. The traveler must ensure that
                he/she has a valid passport and visa and has given the travel agency the correct information
                regarding name and nationality. Please note that visa processing may take several weeks. Your
                passport must normally be valid for at least six months after returning from your destination.
            </P>
        ),
    },
    {
        id: "vaccination",
        title: "Vaccination Requirements",
        content: (
            <P>
                Information about which vaccinations are required should be obtained from your GP or physician. Any
                advice given by Fruitfulness Travel Limited about vaccinations and/or prophylactic measures should
                be considered as an extra service only — we are not qualified to give medical advice and accept no
                liability for it.
            </P>
        ),
    },
    {
        id: "travel-insurance",
        title: "Travel Insurance",
        content: (
            <div className="space-y-4">
                <P>
                    All travelers should have travel insurance for the trip. This is of paramount importance in case
                    of illness as well as repatriation for other reasons.
                </P>
                <P>
                    Participation in our tours presumes responsible and considerate behavior with respect to both
                    yourself and other people. We do not recommend that travelers venture alone into unfamiliar or
                    remote areas, especially after nightfall.
                </P>
            </div>
        ),
    },
    {
        id: "liability",
        title: "Liability Limitations",
        content: (
            <div className="space-y-4">
                <P>
                    Fruitfulness Travel Limited has no direct day-to-day control over its suppliers and accordingly
                    accepts no responsibility for any injury, damage, loss, accident, delay, irregularity or
                    inconvenience which may be occasioned by any defect in anything utilized by any supplier.
                </P>
                <P>
                    Fruitfulness Travel Limited shall not be liable for any loss or expense arising from
                    cancellation or curtailment of the tour however caused, save to the extent that such loss was
                    caused directly by the negligence of Fruitfulness Travel Limited. In the case of a claim being
                    made, Fruitfulness Travel Limited must receive said claim in writing no later than{" "}
                    <S>28 days</S> from the end of our services under the contract.
                </P>
            </div>
        ),
    },
    {
        id: "claims",
        title: "Claims",
        content: (
            <div className="space-y-6">
                <P>
                    If you have a complaint it must be directed to Fruitfulness Travel Limited or our local
                    representative as soon as the problem comes to light so that we may rectify the situation.
                </P>
                <P>
                    Should you remain dissatisfied, please write to us setting out the complaint in detail within{" "}
                    <S>28 days</S> of the end of the tour. Should any legal dispute arise it must be settled in
                    Nairobi, Kenya.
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
                title="Terms & Conditions"
                image="https://images.unsplash.com/photo-1652690527826-dcddbd1eb46e?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
                statement="Clear commitments and transparent standards for every luxury journey."
                meta={["Last updated: March 25, 2026", "Fruitfulness Travel Limited"]}
                items={[
                    {
                        title: "Transparent Bookings",
                        text: "Clear payment schedules, verified lodge reservations, and straightforward cancellation policies.",
                    },
                    {
                        title: "Wilderness Safety",
                        text: "Responsible travel standards with licensed guides and clear traveler guidelines.",
                    },
                    {
                        title: "Guest Peace of Mind",
                        text: "Comprehensive agreements ensuring seamless safari coordination across East Africa.",
                    },
                ]}
            />

            <div className="container mx-auto px-5 py-[65px] md:px-10 md:py-[90px] lg:px-20">
                {/* intro */}
                <div className="grid gap-10 pb-[65px] md:pb-[90px] lg:grid-cols-[1fr_2fr] lg:gap-12">
                    <div className="space-y-4">
                        <span className={`${fMono} inline-flex items-center gap-2 rounded-[40px] border ${hairline} px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.04em] text-[rgba(239,236,228,0.6)]`}>
                            <span className="size-1.5 rounded-full bg-[#FF3D17]" />
                            Active agreement
                        </span>
                        <p className={caption}>Last updated March 25, 2026 · Registered in Nairobi, Kenya</p>
                    </div>
                    <div className="space-y-8">
                        <h2 className={`${fSerif} text-[36px] leading-[1.05] tracking-[-0.01em] md:text-[64px]`}>
                            Booking terms &amp; travel conditions
                        </h2>
                        <P>
                            Please be aware that it is important that you have familiarized yourself thoroughly with
                            the terms of agreement of a tour. These terms comprise the following elements: the
                            brochure and/or website information, including price list and itinerary and the invoice
                            and terms and conditions. If the tour is booked on the Fruitfulness Travel Limited
                            website you should read all the relevant information contained within the document.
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
                        <nav aria-label="Terms contents">
                            <ol>
                                {termsSections.map((s, n) => (
                                    <li key={s.id}>
                                        <a
                                            href={`#${s.id}`}
                                            className={`group flex items-baseline gap-3 border-t ${hairline} py-2.5 text-[rgba(239,236,228,0.6)] transition-colors hover:text-[#EFECE4]`}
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
                        {termsSections.map((section, n) => (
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
                            about the terms?
                        </span>
                    </h3>
                    <div className="mt-8 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
                        <p className={`${fSans} max-w-xl text-[17px] leading-normal text-[rgba(239,236,228,0.72)]`}>
                            Our safari travel specialists are available to answer any questions about deposits,
                            payment schedules, or safari logistics.
                        </p>
                        <div className="flex flex-wrap items-center gap-3">
                            <HeroButton href="/contact" variant="accent">
                                Contact our team <ArrowUpRight size={16} className="ml-1" />
                            </HeroButton>
                            <HeroButton href="/privacy" variant="light">
                                View Privacy Policy
                            </HeroButton>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Page;