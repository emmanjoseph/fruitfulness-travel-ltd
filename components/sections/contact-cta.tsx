"use client"
import React from 'react'
import WorldMap from "@/components/ui/world-map";
import { motion } from "motion/react";

const ContactCta = () => {

    return (
        <div className=" py-40 dark:bg-black  w-full">
            <p className="font-bold text-4xl text-center md:text-6xl dark:text-white text-black">
                Join the{" "}
                <span className="text-neutral-400">
        {"Journey".split("").map((char, idx) => (
            <motion.span
                key={idx}
                className="inline-block"
                initial={{ x: -10, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: idx * 0.04 }}
            >
                {char}
            </motion.span>
        ))}
    </span>
            </p>
            <p className="text-sm md:text-lg text-neutral-500 max-w-2xl mx-auto py-4 text-center">
                Travellers from every corner of the world come to Kenya for one reason: the wild. Let us plan your safari, from the first flight to the final sunset over the Mara.
            </p>
            <WorldMap
                dots={[
                    { start: { lat: 51.5074, lng: -0.1278 },   end: { lat: -1.2921, lng: 36.8219 } },  // London → Nairobi
                    { start: { lat: 40.7128, lng: -74.006 },   end: { lat: -1.4061, lng: 35.0 } },     // New York → Maasai Mara
                    { start: { lat: 25.2048, lng: 55.2708 },   end: { lat: -4.0435, lng: 39.6682 } },  // Dubai → Mombasa
                    { start: { lat: 50.1109, lng: 8.6821 },    end: { lat: -2.6527, lng: 37.2606 } },  // Frankfurt → Amboseli
                    { start: { lat: 34.0522, lng: -118.2437 }, end: { lat: -2.3333, lng: 34.8333 } },  // Los Angeles → Serengeti
                    { start: { lat: 19.076, lng: 72.8777 },    end: { lat: -6.1659, lng: 39.2026 } },  // Mumbai → Zanzibar
                    { start: { lat: -33.8688, lng: 151.2093 }, end: { lat: -3.3869, lng: 36.683 } },   // Sydney → Arusha
                    { start: { lat: -26.2041, lng: 28.0473 },  end: { lat: -1.9441, lng: 30.0619 } },  // Johannesburg → Kigali
                ]}
            />
        </div>
    )
}
export default ContactCta