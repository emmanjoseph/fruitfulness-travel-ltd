"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { display, serif, sans, mono } from "@/lib/fonts";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface FaqItemProps {
    faq: { question: string; answer: string };
    index: number;
    isOpen: boolean;
    onToggle: () => void;
}

const FaqItem = ({ faq, index, isOpen, onToggle }: FaqItemProps) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: index * 0.05, ease }}
            className="relative border-t border-[#0d0d0b]/15 last:border-b"
        >
            {/* Vermilion bar that grows when open */}
            <motion.span
                aria-hidden
                className="absolute left-0 top-0 h-full w-[3px] origin-top bg-[#ff3d17]"
                initial={false}
                animate={{ scaleY: isOpen ? 1 : 0 }}
                transition={{ duration: 0.4, ease }}
            />

            {/* Light surface tint when open */}
            <motion.span
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-[#f7f5f0]"
                initial={false}
                animate={{ opacity: isOpen ? 1 : 0 }}
                transition={{ duration: 0.3 }}
            />

            <button
                type="button"
                onClick={onToggle}
                aria-expanded={isOpen}
                className="relative flex w-full items-start gap-4 px-4 py-6 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0d0d0b] min-[810px]:gap-6 min-[810px]:px-6 min-[810px]:py-7"
            >
                <span
                    className={`mt-2 w-6 shrink-0 font-[family-name:var(--font-mono)] text-xs font-medium tabular-nums tracking-[0.04em] transition-colors duration-300 ${
                        isOpen ? "text-[#ff3d17]" : "text-[#0d0d0b]/50"
                    }`}
                >
                    {String(index + 1).padStart(2, "0")}
                </span>

                <motion.span
                    className="flex-1 font-[family-name:var(--font-serif)] text-[26px] italic leading-[1.1] tracking-[-0.01em] min-[810px]:text-[30px]"
                    initial={false}
                    animate={{ x: isOpen ? 6 : 0 }}
                    whileHover={{ x: 6 }}
                    transition={{ duration: 0.3, ease }}
                >
                    {faq.question}
                </motion.span>

                {/* Plus -> × */}
                <motion.span
                    aria-hidden
                    className="relative mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full border"
                    initial={false}
                    animate={{
                        rotate: isOpen ? 45 : 0,
                        backgroundColor: isOpen ? "#0d0d0b" : "rgba(13,13,11,0)",
                        borderColor: isOpen ? "#0d0d0b" : "rgba(13,13,11,0.25)",
                    }}
                    transition={{ duration: 0.4, ease }}
                >
                    <span className={`absolute h-px w-3 ${isOpen ? "bg-white" : "bg-[#0d0d0b]"}`} />
                    <span className={`absolute h-3 w-px ${isOpen ? "bg-white" : "bg-[#0d0d0b]"}`} />
                </motion.span>
            </button>

            <AnimatePresence initial={false}>
                {isOpen && (
                    <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                            height: { duration: 0.45, ease },
                            opacity: { duration: 0.3, delay: 0.05 },
                        }}
                        className="relative overflow-hidden"
                    >
                        <motion.p
                            initial={{ y: -8 }}
                            animate={{ y: 0 }}
                            exit={{ y: -8 }}
                            transition={{ duration: 0.4, ease }}
                            className="max-w-[60ch] pb-8 pl-14 pr-6 font-[family-name:var(--font-sans)] text-[17px] leading-[1.5] text-[#0d0d0b]/70 min-[810px]:pl-[72px] min-[810px]:pr-16"
                        >
                            {faq.answer}
                        </motion.p>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

const FaqSection = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section
            className={`${display.variable} ${serif.variable} ${sans.variable} ${mono.variable} bg-white text-[#0d0d0b]`}
        >
            <div className="mx-auto flex container flex-col gap-7 px-2 pb-16 pt-14 min-[810px]:gap-10 min-[810px]:px-2 min-[810px]:pb-[90px] min-[810px]:pt-[72px] min-[1440px]:gap-14 min-[1440px]:px-2 min-[1440px]:pb-[120px] min-[1440px]:pt-[90px]">
                {/* Label */}
                <p className="font-[family-name:var(--font-mono)] text-xs font-medium uppercase leading-[1.4] tracking-[0.04em] text-[#0d0d0b]/60">
                    (05) — Frequently asked questions
                </p>

                <div className="grid gap-10 min-[810px]:grid-cols-[5fr_7fr] min-[810px]:gap-12 min-[1440px]:gap-20">
                    {/* Left: sticky intro */}
                    <div className="flex flex-col gap-8 min-[810px]:sticky min-[810px]:top-24 min-[810px]:self-start">
                        <h2 className="font-[family-name:var(--font-display)] text-[46px] font-black uppercase leading-[0.95] tracking-[-0.01em] min-[810px]:text-[72px] min-[810px]:leading-[0.9] min-[1440px]:text-[104px] min-[1440px]:leading-[0.88]">
                            Didn’t find{" "}
                            <span className="font-[family-name:var(--font-serif)] text-[48px] font-normal normal-case italic leading-[0.95] text-[#ff3d17] underline decoration-[0.04em] underline-offset-[0.08em] min-[810px]:text-[76px] min-[810px]:leading-[0.92] min-[1440px]:text-[108px] min-[1440px]:leading-[0.9]">
                                your answer?
                            </span>
                        </h2>

                        <p className="max-w-[40ch] font-[family-name:var(--font-sans)] text-[17px] leading-[1.5] text-[#0d0d0b]/70">
                            No worries! If you have any other questions or need more
                            information, feel free to reach out directly. I’m always happy
                            to help and make sure you feel confident before booking your
                            trip. Let’s chat!
                        </p>
                    </div>

                    {/* Right: accordion */}
                    <div>
                        {faqs.map((faq, i) => (
                            <FaqItem
                                key={faq.question}
                                faq={faq}
                                index={i}
                                isOpen={openIndex === i}
                                onToggle={() => setOpenIndex(openIndex === i ? null : i)}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FaqSection

const faqs = [
    {
        "question": "What is the difference between a citizen and non-resident price?",
        "answer": "Citizen prices apply to Kenyan nationals and East African Community residents, who pay Kenya Wildlife Service park fees at a subsidized rate. Non-resident prices apply to international visitors and reflect the higher KWS gazetted rates for foreign nationals. Both are clearly listed on each journey so you know exactly what you're paying for."
    },
    {
        "question": "When is the best time to witness the Great Migration in the Maasai Mara?",
        "answer": "The dramatic Mara River crossings — where wildebeest leap into crocodile-filled waters — typically happen between July and October. However, migration herds are present in the broader Mara ecosystem from June through November. January to February is also excellent for witnessing calving season in the Serengeti."
    },
    {
        "question": "Are park entry fees included in the package price?",
        "answer": "It depends on the pricing tier. Our Midrange and Luxury packages typically bundle Kenya Wildlife Service park fees into the total price. Budget packages may list park fees separately since they vary by nationality and park. Each journey's inclusions and exclusions are clearly listed so there are no surprises at the gate."
    },
    {
        "question": "How do I get to the safari destination from Nairobi?",
        "answer": "Most of our journeys include either a road transfer in a 4x4 safari vehicle or a private charter flight from Wilson Airport in Nairobi, depending on your chosen tier. Road transfers to the Maasai Mara take approximately 5–6 hours, while a charter flight takes around 45 minutes. Luxury packages typically include flights by default."
    },
    {
        "question": "What vaccinations or health requirements do I need before travelling?",
        "answer": "Yellow fever vaccination is required if you are arriving from a yellow fever endemic country. We strongly recommend being up to date on routine vaccinations and consulting your doctor about malaria prophylaxis at least 4–6 weeks before travel. A Yellow Fever certificate may be checked at the airport on arrival."
    },
    {
        "question": "Can I customise a package or travel as a private group?",
        "answer": "Absolutely. All our journeys can be tailored for private groups, honeymoons, family travel, or corporate retreats. You can adjust the number of days, accommodation tier, activities, and travel dates. Reach out to us directly and we will build an itinerary around your preferences and budget."
    },
    {
        "question": "What is your cancellation and refund policy?",
        "answer": "Cancellations made 30 or more days before departure receive a full refund minus a 10% administration fee. Cancellations between 15–29 days before departure are refunded at 50%. Cancellations within 14 days of departure are non-refundable. We strongly recommend purchasing comprehensive travel insurance to cover unforeseen cancellations."
    },
    {
        "question": "Do I need travel insurance and what should it cover?",
        "answer": "Travel insurance is not mandatory but is strongly recommended. Your policy should cover emergency medical evacuation, trip cancellation, lost luggage, and personal liability. While Flying Doctors evacuation cover is included in all our packages, it covers emergency air evacuation only and does not replace a full travel insurance policy."
    }
]