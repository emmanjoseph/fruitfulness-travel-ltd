import type { Metadata } from 'next';
import React from 'react'
import Navbar from "@/components/navbar";
import Footer from "@/components/sections/footer";
import {Suspense} from "react";

export const metadata: Metadata = {
    title: 'Small-Group Safaris Across Savannah, Coast & Mountain',
    description: 'Take part in game drives at dawn, spend the entire day outside, and spend the evenings by the campfire on a small-group safari. We plan every detail of the Savannah, seaside, and mountain sceneries of Kenya for a maximum of twelve visitors.',
}

const Layout = ({children}:{children: React.ReactNode}) => {
    return (
        <main>
            <div className="absolute inset-x-0 top-0 z-20 flex flex-col">
                <Navbar/>
            </div>
            {children}
            <Suspense>
                <Footer/>
            </Suspense>
        </main>
    )
}
export default Layout
