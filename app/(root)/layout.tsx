import React from 'react'
import Navbar from "@/components/navbar";
import Footer from "@/components/sections/footer";

const Layout = ({children}:{children: React.ReactNode}) => {
    return (
        <main>
            <Navbar/>
            {children}
            <Footer/>
        </main>
    )
}
export default Layout
