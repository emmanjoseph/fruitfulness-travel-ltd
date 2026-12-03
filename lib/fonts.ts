import { Big_Shoulders, Geist, Geist_Mono, Instrument_Serif } from "next/font/google";

export const display = Big_Shoulders({ subsets: ["latin"], weight: "900", variable: "--font-display" });
export const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: "italic", variable: "--font-serif" });
export const sans = Geist({ subsets: ["latin"], variable: "--font-sans" });
export const mono = Geist_Mono({ subsets: ["latin"], weight: "500", variable: "--font-mono" });