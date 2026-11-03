import React from "react";
import Link from "next/link";
import {
    ArrowUpRight,
    Ban,
    CalendarCheck,
    CreditCard,
    FileText,
    Globe,
    HelpCircle,
    Mail,
    MapPin,
    Phone,
    Plane,
    RefreshCw,
    Scale,
    ShieldCheck,
    Syringe,
    Users,
    XCircle,
} from "lucide-react";
import PageHero from "@/components/pages-hero";

export const metadata = {
    title: "Terms & Conditions | Fruitfulness Travel",
    description:
        "Review Fruitfulness Travel Limited's booking terms, payment rules, cancellation policy, travel document requirements, and liability details.",
};

const P = ({ children }: { children: React.ReactNode }) => (
    <p className="text-sm leading-relaxed text-zinc-300">{children}</p>
);

const cancellationTiers = [
    { period: "No show", fee: "100%" },
    { period: "1–7 days before departure", fee: "75%" },
    { period: "7–14 days before departure", fee: "50%" },
    { period: "Above 14 days before departure", fee: "25%" },
];

const termsSections = [
    {
        id: "website-terms",
        title: "Website Terms and Conditions",
        icon: Globe,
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
        icon: CalendarCheck,
        content: (
            <div className="space-y-4">
                <P>
                    In order to make your booking, please make sure that you have the correct names, nationality
                    and date of birth of all the travelers as per their passport. If a hotel is fully booked,
                    Fruitfulness Travel Limited will try to offer you an alternative property of similar standard
                    and location.
                </P>
                <P>
                    A booking is binding for both the customer and travel agency once the deposit has been paid.
                </P>
            </div>
        ),
    },
    {
        id: "payment",
        title: "Condition of Payment",
        icon: CreditCard,
        content: (
            <div className="space-y-4">
                <P>
                    The following rules apply unless other conditions are stipulated in the tour itinerary or
                    practical information relating to the specific tour on our website.
                </P>
                <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                        <div className="font-semibold text-white">Peak Season Deposit</div>
                        <p className="mt-2 text-xs text-zinc-300">
                            A <strong className="text-white">50% mandatory deposit</strong> based on the total value
                            of the respective booking is payable{" "}
                            <strong className="text-white">7 days</strong> after receiving the consent to proceed.
                        </p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                        <div className="font-semibold text-white">Balance of Payment</div>
                        <p className="mt-2 text-xs text-zinc-300">
                            To be paid strictly{" "}
                            <strong className="text-white">60 days before arrival</strong>. All vouchers and
                            confirmations will be sent once fully paid.
                        </p>
                    </div>
                </div>
            </div>
        ),
    },
    {
        id: "safari-orientation",
        title: "Safari Orientation",
        icon: Users,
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
        icon: RefreshCw,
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
        icon: XCircle,
        content: (
            <div className="space-y-4">
                <P>In case a booking is cancelled, the following cancellation fees shall apply:</P>
                <ul className="space-y-2">
                    {cancellationTiers.map((tier) => (
                        <li
                            key={tier.period}
                            className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-xs"
                        >
                            <span className="text-zinc-300">{tier.period}</span>
                            <span className="font-semibold text-rose-300">{tier.fee}</span>
                        </li>
                    ))}
                </ul>
                <div className="rounded-xl border border-rose-500/20 bg-rose-500/5 p-3.5 text-xs text-rose-200">
                    <strong className="text-rose-300">Note:</strong> During peak season (July–September), a 100%
                    non-refundable fee applies for accommodation costs.
                </div>
            </div>
        ),
    },
    {
        id: "cancellation-agency",
        title: "Cancellation by Travel Agency",
        icon: Ban,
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
        icon: FileText,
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
        icon: Plane,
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
        icon: Syringe,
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
        icon: ShieldCheck,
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
        icon: Scale,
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
                    <strong className="text-white">28 days</strong> from the end of our services under the contract.
                </P>
            </div>
        ),
    },
    {
        id: "claims",
        title: "Claims",
        icon: HelpCircle,
        content: (
            <div className="space-y-4">
                <P>
                    If you have a complaint it must be directed to Fruitfulness Travel Limited or our local
                    representative as soon as the problem comes to light so that we may rectify the situation.
                </P>
                <P>
                    Should you remain dissatisfied, please write to us setting out the complaint in detail within{" "}
                    <strong className="text-white">28 days</strong> of the end of the tour. Should any legal dispute
                    arise it must be settled in Nairobi, Kenya.
                </P>
                <div className="space-y-3 rounded-2xl border border-white/15 bg-white/5 p-5 text-xs text-zinc-300">
                    <div className="flex items-center gap-2.5">
                        <MapPin className="size-4 shrink-0 text-emerald-400" />
                        <span>Viewpark Towers 17th floor, 100-102, Nairobi, Kenya</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                        <Mail className="size-4 shrink-0 text-emerald-400" />
                        <a href="mailto:info@fruitfulnesstravel.co.ke" className="text-white hover:underline">
                            info@fruitfulnesstravel.co.ke
                        </a>
                    </div>
                    <div className="flex items-center gap-2.5">
                        <Phone className="size-4 shrink-0 text-emerald-400" />
                        <a href="tel:+254769322991" className="text-white hover:underline">
                            +254 769 322 991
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
                    title="Terms & Conditions"
                    image="https://images.unsplash.com/photo-1658823201544-c38e58685942?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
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
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/70 via-transparent " />
            </div>

            {/* Terms Content Body */}
            <div className="bg-black py-20 text-zinc-200">
                <div className="container mx-auto px-4 md:px-8">
                    {/* Top Summary Card */}
                    <div className="mx-auto max-w-4xl rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.08] to-white/[0.02] p-6 backdrop-blur-md md:p-8">
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                            <div>
                                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
                                    <span className="size-1.5 animate-pulse rounded-full bg-emerald-400" />
                                    Active Agreement
                                </span>
                                <h2 className="mt-2 text-2xl font-bold tracking-tight text-white md:text-3xl">
                                    Booking Terms & Travel Conditions
                                </h2>
                                <p className="mt-1 text-xs text-zinc-400">
                                    Last updated March 25, 2026 • Registered in Nairobi, Kenya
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
                            Please be aware that it is important that you have familiarized yourself thoroughly with
                            the terms of agreement of a tour. These terms comprise the following elements: the
                            brochure and/or website information, including price list and itinerary and the invoice
                            and terms and conditions. If the tour is booked on the Fruitfulness Travel Limited
                            website you should read all the relevant information contained within the document.
                        </p>
                    </div>

                    {/* Terms Sections */}
                    <div className="mx-auto mt-12 max-w-4xl space-y-8">
                        {termsSections.map((section) => {
                            const Icon = section.icon;
                            return (
                                <section
                                    key={section.id}
                                    id={section.id}
                                    className="scroll-mt-24 rounded-3xl border border-white/10 bg-zinc-950/70 p-6 shadow-xl backdrop-blur-sm transition-colors hover:border-white/20 md:p-8"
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

                    {/* Bottom Support CTA Box */}
                    <div className="mx-auto mt-16 max-w-4xl rounded-3xl border border-emerald-500/20 bg-emerald-950/20 p-8 text-center backdrop-blur-sm">
                        <h3 className="text-xl font-semibold text-white">Need clarification on our terms?</h3>
                        <p className="mx-auto mt-2 max-w-xl text-xs text-zinc-300 md:text-sm">
                            Our safari travel specialists are available to answer any questions about deposits,
                            payment schedules, or safari logistics.
                        </p>
                        <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
                            <Link
                                href="/contact"
                                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-semibold text-black transition hover:bg-zinc-200"
                            >
                                Contact our team
                                <ArrowUpRight className="size-4" />
                            </Link>
                            <Link
                                href="/privacy"
                                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-xs font-semibold text-white transition hover:bg-white/10"
                            >
                                View Privacy Policy
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Page;