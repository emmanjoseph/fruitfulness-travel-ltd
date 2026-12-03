import React from 'react'
import Navbar from "@/components/navbar";
import Footer from "@/components/sections/footer";
import {Suspense} from "react";

const Layout = ({children}:{children: React.ReactNode}) => {
    return (
        <main>
            <Navbar/>
            {children}
            <Suspense>
                <Footer/>
            </Suspense>
        </main>
    )
}
export default Layout
