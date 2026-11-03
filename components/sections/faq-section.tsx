"use client"
import React, { useState } from 'react'
import { motion, AnimatePresence } from "motion/react"
import LineTextReveal from "@/components/line-text-reveal";


const ease = [0.22, 1, 0.36, 1]

interface FaqItems {
    faq: {
        question: string;
        answer: string;
    }
    index: number;
    isOpen: boolean;
    onToggle: () => void;
}

const FaqItem = ({ faq, index, isOpen, onToggle }: FaqItems) => {

    return (
        <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            // @ts-ignore
            transition={{ duration: 0.5, delay: index * 0.05, ease }}
            className="group relative border-b border-border/60 last:border-b-0"
        >
            {/* Accent bar that grows when open */}
            <motion.span
                aria-hidden
                className="absolute left-0 top-0 h-full w-0.5 origin-top bg-primary"
                initial={false}
                animate={{ scaleY: isOpen ? 1 : 0 }}
                // @ts-ignore
                transition={{ duration: 0.4, ease }}
            />

            {/* Soft background tint when open */}
            <motion.span
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-primary/5"
                initial={false}
                animate={{ opacity: isOpen ? 1 : 0 }}
                transition={{ duration: 0.3 }}
            />

            <button
                type="button"
                onClick={onToggle}
                aria-expanded={isOpen}
                className="relative flex w-full items-start gap-4 px-4 py-5 text-left"
            >
                <motion.span
                    className="mt-1 w-6 shrink-0 font-mono text-sm tabular-nums"
                    initial={false}
                    animate={{ opacity: isOpen ? 1 : 0.4 }}
                >
                    {String(index + 1).padStart(2, "0")}
                </motion.span>

                <motion.span
                    className="flex-1 text-base font-semibold leading-snug md:text-lg"
                    initial={false}
                    animate={{ x: isOpen ? 6 : 0 }}
                    whileHover={{ x: 6 }}
                    // @ts-ignore
                    transition={{ duration: 0.3, ease }}
                >
                    {faq.question}
                </motion.span>

                {/* Plus -> X icon */}
                <motion.span
                    className="relative mt-1 flex size-7 shrink-0 items-center justify-center rounded-full border border-border"
                    initial={false}
                    animate={{
                        rotate: isOpen ? 135 : 0,
                        backgroundColor: isOpen ? "var(--primary)" : "transparent",
                    }}
                    // @ts-ignore
                    transition={{ duration: 0.4, ease }}
                >
                    <span className={`absolute h-px w-3 ${isOpen ? "bg-primary-foreground" : "bg-current"}`} />
                    <span className={`absolute h-3 w-px ${isOpen ? "bg-primary-foreground" : "bg-current"}`} />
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
                            // @ts-ignore
                            height: { duration: 0.45, ease },
                            opacity: { duration: 0.3, delay: 0.05 },
                        }}
                        className="relative overflow-hidden"
                    >
                        <motion.p
                            initial={{ y: -8 }}
                            animate={{ y: 0 }}
                            exit={{ y: -8 }}
                            // @ts-ignore
                            transition={{ duration: 0.4, ease }}
                            className="pb-6 pl-14 pr-12 text-sm leading-relaxed text-neutral-500 md:text-base"
                        >
                            {faq.answer}
                        </motion.p>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    )
}

const FaqSection = () => {
    const [openIndex, setOpenIndex] = useState(0)

    return (
        <section className={'py-10 border border-border/60'}>
            <div className={'container mx-auto px-2 '}>
                <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-9 md:sticky md:top-24 md:self-start">
                        <h1 className={'font-bold text-xl text-neutral-500'}>[ Frequently Asked Questions ]</h1>
                        <h1 className={'font-bold text-2xl'}>Didn’t find your answer?</h1>
                        <LineTextReveal
                            className="max-w-xs text-xl font-medium leading-snug text-neutral-500"
                            text={'No worries! If you have any other questions or need more information, feel free to reach out directly. I’m always happy to help and make sure you feel confident before booking your session. Let’s chat!'}/>
                    </div>

                    <div className="border border-border/60">
                        {faqs.map((faq, i) => (
                            <FaqItem
                                key={faq.question}
                                faq={faq}
                                index={i}
                                isOpen={openIndex === i}
                                // @ts-ignore
                                onToggle={() => setOpenIndex(openIndex === i ? null : i)}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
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