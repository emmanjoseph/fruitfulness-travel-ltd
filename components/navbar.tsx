"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, PalmtreeIcon } from "lucide-react";

/* Louver theme: Background #0D0D0B · Foreground #EFECE4 · Accent #FF3D17 · Deep #C92A0C
   Fonts from lib/fonts.ts variables (display, serif, sans, mono). */
const fDisplay = "font-[family-name:var(--font-display)]";
const fSerif = "font-[family-name:var(--font-serif)]";
const fSans = "font-[family-name:var(--font-sans)]";
const fMono = "font-[family-name:var(--font-mono)]";

const hairline = "border-[rgba(239,236,228,0.16)]";
const ease = [0.76, 0, 0.24, 1] as const;

const links = [
    { href: "/tours", label: "Tours" },
    { href: "/about", label: "About us" },
    { href: "/contact", label: "Contact us" },
    { href: "/blogs", label: "Blog" },
];

const CTA_HREF = "/enquire"; // change if "Reserve a tour" should go elsewhere

function Logo({ className = "" }: { className?: string }) {
    return (
        <span className={`flex items-baseline gap-1.5 ${className}`}>
            <PalmtreeIcon size={17} className="self-center text-[#80FF00]" />
            <span className={`${fDisplay} text-[20px] font-black uppercase leading-none tracking-[-0.01em]`}>
                Fruitfulness
            </span>
            <span className={`${fSerif} text-[19px] italic leading-none text-[#80FF00]`}>travel</span>
        </span>
    );
}

/** text that rolls up to a vermilion copy on hover */
function Roll({ children }: { children: string }) {
    const t = "block transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:-translate-y-full";
    return (
        <span className="relative block overflow-hidden">
            <span className={t}>{children}</span>
            <span aria-hidden="true" className={`${t} absolute left-0 top-full text-[#FF3D17]`}>
                {children}
            </span>
        </span>
    );
}

const Navbar = () => {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);

    const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

    // close the menu on navigation
    useEffect(() => setOpen(false), [pathname]);

    // lock page scroll + Esc to close while the menu is open
    useEffect(() => {
        if (!open) return;
        const prev = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
        window.addEventListener("keydown", onKey);
        return () => {
            document.body.style.overflow = prev;
            window.removeEventListener("keydown", onKey);
        };
    }, [open]);

    return (
        <>
            <header
                className={`absolute inset-x-0 top-0 z-20 flex h-[62px] items-stretch border-b ${hairline} bg-[#0D0D0B]/30 text-[#EFECE4] backdrop-blur-md md:h-[72px]`}
            >
                <Link href="/" aria-label="Fruitfulness Travel, home" className={`flex items-center border-r ${hairline} px-5 md:px-10 lg:px-14`}>
                    <Logo />
                </Link>

                {/* desktop links */}
                <nav aria-label="Main" className="hidden flex-1 items-center justify-center gap-10 md:flex">
                    {links.map((l, n) => {
                        const active = isActive(l.href);
                        return (
                            <Link
                                key={l.href}
                                href={l.href}
                                aria-current={active ? "page" : undefined}
                                className={`group flex items-start gap-1.5 ${fMono} text-xs font-medium uppercase tracking-[0.04em] transition-colors ${
                                    active ? "text-[#EFECE4]" : "text-[rgba(239,236,228,0.6)] hover:text-[#EFECE4]"
                                }`}
                            >
                                <span className={`text-[9px] leading-none ${active ? "text-[#FF3D17]" : "text-[rgba(239,236,228,0.4)]"}`}>
                                    {String(n + 1).padStart(2, "0")}
                                </span>
                                <Roll>{l.label}</Roll>
                            </Link>
                        );
                    })}
                </nav>
                <div className="flex-1 md:hidden" />

                {/* desktop CTA */}
                <div className={`hidden items-center border-l ${hairline} px-6 md:flex`}>
                    <Link
                        href={CTA_HREF}
                        className={`${fSans} group inline-flex items-center gap-1.5 rounded-[40px] bg-[#80FF00] px-5 py-2.5 text-sm font-medium tracking-[-0.01em] text-[#0D0D0B] transition-colors hover:bg-[#C92A0C]`}
                    >
                        Reserve a tour
                        <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:rotate-45" />
                    </Link>
                </div>

                {/* mobile menu button */}
                <button
                    type="button"
                    onClick={() => setOpen(true)}
                    aria-expanded={open}
                    aria-controls="mobile-menu"
                    className={`flex items-center gap-2 border-l ${hairline} px-5 ${fMono} text-xs font-medium uppercase tracking-[0.04em] md:hidden`}
                >
                    <span className="size-1.5 rounded-full bg-[#FF3D17]" />
                    Menu
                </button>
            </header>

            {/* mobile full-screen menu */}
            <AnimatePresence>
                {open && (
                    <motion.div
                        id="mobile-menu"
                        role="dialog"
                        aria-modal="true"
                        aria-label="Menu"
                        className="fixed inset-0 z-50 flex flex-col bg-[#0D0D0B] text-[#EFECE4] md:hidden"
                        initial={{ clipPath: "inset(0 0 100% 0)" }}
                        animate={{ clipPath: "inset(0 0 0% 0)" }}
                        exit={{ clipPath: "inset(0 0 100% 0)" }}
                        transition={{ duration: 0.7, ease }}
                    >
                        <div className={`flex h-[62px] shrink-0 items-stretch border-b ${hairline}`}>
                            <Link href="/" className={`flex items-center border-r ${hairline} px-5`}>
                                <Logo />
                            </Link>
                            <div className="flex-1" />
                            <button
                                type="button"
                                onClick={() => setOpen(false)}
                                className={`flex items-center gap-2 border-l ${hairline} px-5 ${fMono} text-xs font-medium uppercase tracking-[0.04em]`}
                            >
                                Close
                                <span aria-hidden="true" className="text-base leading-none text-[#FF3D17]">×</span>
                            </button>
                        </div>

                        <nav aria-label="Mobile" className="flex flex-1 flex-col justify-center px-5">
                            <ul>
                                {links.map((l, n) => {
                                    const active = isActive(l.href);
                                    return (
                                        <li key={l.href} className={`overflow-hidden border-b ${hairline}`}>
                                            <motion.div
                                                initial={{ y: "100%" }}
                                                animate={{ y: 0 }}
                                                exit={{ y: "100%" }}
                                                transition={{ duration: 0.8, ease, delay: 0.25 + n * 0.07 }}
                                            >
                                                <Link
                                                    href={l.href}
                                                    aria-current={active ? "page" : undefined}
                                                    className="flex items-baseline gap-4 py-4"
                                                >
                                                    <span className={`${fMono} text-xs tabular-nums text-[#FF3D17]`}>
                                                        {String(n + 1).padStart(2, "0")}
                                                    </span>
                                                    <span
                                                        className={`${fDisplay} text-[clamp(52px,16vw,96px)] font-black uppercase leading-[0.9] tracking-[-0.01em] ${
                                                            active ? "text-[#FF3D17]" : ""
                                                        }`}
                                                    >
                                                        {l.label}
                                                    </span>
                                                </Link>
                                            </motion.div>
                                        </li>
                                    );
                                })}
                            </ul>
                        </nav>

                        <motion.div
                            className="space-y-4 px-5 pb-8"
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.6, ease, delay: 0.7 }}
                        >
                            <Link
                                href={CTA_HREF}
                                className={`${fSans} flex items-center justify-center gap-1.5 rounded-[40px] bg-[#FF3D17] px-6 py-3.5 text-base font-medium tracking-[-0.01em] text-[#0D0D0B] transition-colors hover:bg-[#C92A0C]`}
                            >
                                Reserve a tour <ArrowUpRight size={16} />
                            </Link>
                            <p className={`${fMono} text-center text-xs font-medium uppercase tracking-[0.04em] text-[rgba(239,236,228,0.6)]`}>
                                Fruitfulness Travel · Nairobi, Kenya
                            </p>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;