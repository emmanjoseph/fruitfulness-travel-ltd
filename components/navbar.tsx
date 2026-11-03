import React from 'react'
import {PillButton} from "@/components/sections/hero";
import {PalmtreeIcon} from "lucide-react";
import Link from "next/link";

const links = [
    {
        href: "/",
        label: "Home"
    },
    {
        href: "/tours",
        label: "Tours"
    },
    {
        href: "/about",
        label: "About us"
    },
    {
        href: "/contact",
        label: "Contact us"
    },

]

const Navbar = () => {
    return (
        <div>
            {/* nav */}
            <header className="absolute inset-x-0 top-0 z-20 flex h-[62px] items-stretch border-b border-white/15 text-sm">
                <Link href={'/'} className="flex items-center gap-2.5 border-r border-white/15 px-6 md:px-14">
                    <PalmtreeIcon className={'text-white'} size={17}/>
                    <span className="text-base font-semibold tracking-tight text-white">Fruitfulness Travel</span>
                </Link>

                <nav className="hidden flex-1 items-center justify-center gap-8 text-white/70 md:flex">
                    {links.map((l) => (
                        <a key={l.label} href={l.href} className="font-semibold transition-colors hover:text-white">
                            {l.label}
                        </a>
                    ))}
                </nav>
                <div className="flex-1 md:hidden" />


                <div className="flex items-center border-l border-white/15 px-4 md:px-6">
                    <PillButton>Reserve a tour</PillButton>
                </div>
            </header>
        </div>
    )
}
export default Navbar
