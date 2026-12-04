import React from "react";
import { ArrowUpRight } from "lucide-react";
import { display, serif, sans, mono } from "@/lib/fonts";

// swap in your real office coordinates (same as the map on the contact page)
const GOOGLE_MAPS_URL =
    "https://www.google.com/maps/search/?api=1&query=-1.2809163118874876,36.81589364895217";

const info = [
    {
        title: "Visit us",
        description: "Experience bespoke travel planning at our Nairobi headquarters.",
        meta: "Mon – Sat · 8:00 AM – 6:00 PM (EAT)",
        label: "Kenyatta Avenue, CBD, Nairobi, Kenya",
        href: GOOGLE_MAPS_URL,
        external: true,
    },
    {
        title: "Speak with us",
        description: "Connect directly with our dedicated East Africa travel specialists.",
        meta: "Mon – Sat",
        label: "+254 700 000 000",
        href: "tel:+254700000000",
        external: false,
    },
    {
        title: "Write to us",
        description: "Send us your bespoke safari or holiday inquiry anytime.",
        meta: "We reply within a day",
        label: "info@fruitfulnesstravel.com",
        href: "mailto:info@fruitfulnesstravel.com",
        external: false,
    },
];

type CardProps = (typeof info)[number] & { index: number };

const Card = ({ index, title, description, meta, label, href, external }: CardProps) => {
    return (
        <a
            href={href}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="group flex min-h-[280px] flex-col justify-between gap-10 border-t border-[#efece4]/15 px-3 py-7 transition-colors hover:bg-[#ff3d17] hover:text-[#0d0d0b] min-[810px]:min-h-[340px] min-[810px]:border-l min-[810px]:px-6 min-[810px]:py-8 min-[810px]:first:border-l-0"
        >
            <div className="flex flex-col gap-4">
                <span className="font-[family-name:var(--font-mono)] text-xs font-medium uppercase leading-[1.4] tracking-[0.04em] text-[#efece4]/60 group-hover:text-[#0d0d0b]/80">
                    ({String(index + 1).padStart(2, "0")}) — {meta}
                </span>
                <h3 className="font-[family-name:var(--font-serif)] text-[36px] leading-[1.02] tracking-[-0.01em] min-[1440px]:text-[52px]">
                    {title}
                </h3>
                <p className="max-w-[34ch] font-[family-name:var(--font-sans)] text-[17px] leading-[1.5] text-[#efece4]/70 group-hover:text-[#0d0d0b]/80">
                    {description}
                </p>
            </div>

            <span className="flex items-center justify-between gap-4 border-b border-current/40 pb-2 font-[family-name:var(--font-sans)] text-base font-medium leading-[1.3] tracking-[-0.01em]">
                <span className="break-words">{label}</span>
                <ArrowUpRight className="size-5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
        </a>
    );
};

const ContactForm = () => {
    return (
        <div
            className={`${display.variable} ${serif.variable} ${sans.variable} ${mono.variable} grid grid-cols-1 border-b border-[#efece4]/15 min-[810px]:grid-cols-3`}
        >
            {info.map((item, index) => (
                <Card key={item.title} index={index} {...item} />
            ))}
        </div>
    );
};

export default ContactForm;