"use server";

import { after } from "next/server";
import { Client, ID, TablesDB } from "node-appwrite";
import { getTour } from "@/lib/tours";
// import { notifyTeam } from "@/lib/notify"; // your email/WhatsApp ping

export type EnquiryState = {
    ok: boolean;
    name?: string;
    message?: string;
    errors?: Partial<Record<"tour" | "name" | "email" | "phone" | "adults" | "children" | "travel_date" | "message", string>>;
    values?: Record<string, string>;
};

const client = new Client()
    .setEndpoint(process.env.APPWRITE_ENDPOINT!)
    .setProject(process.env.APPWRITE_PROJECT_ID!)
    .setKey(process.env.APPWRITE_API_KEY!);

const tablesDB = new TablesDB(client);

const isRealIsoDate = (s: string) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
    const d = new Date(`${s}T00:00:00Z`);
    return !Number.isNaN(d.getTime()) && d.toISOString().startsWith(s); // rejects 2027-02-31
};

function normalizePhone(raw: string) {
    const p = raw.replace(/[^\d+]/g, "");
    if (/^0[17]\d{8}$/.test(p)) return `+254${p.slice(1)}`; // 0712… / 0112…
    if (/^254\d{9}$/.test(p)) return `+${p}`;
    if (p.startsWith("00")) return `+${p.slice(2)}`;
    return p;
}

export async function submitEnquiry(_prev: EnquiryState, formData: FormData): Promise<EnquiryState> {
    if (formData.get("website")) return { ok: true }; // honeypot

    const values = Object.fromEntries(Array.from(formData.entries()).map(([k, v]) => [k, String(v)]));
    const text = (k: string) => (values[k] ?? "").trim();

    const name = text("name");
    const email = text("email").toLowerCase();
    const phone = text("phone");
    const tour = text("tour");
    const travelDate = text("travel_date");
    const message = text("message");
    const flexible = values.flexible === "on";
    const adults = Number(text("adults"));
    const children = Number(text("children") || 0);

    // yesterday in Nairobi: lenient for clients whose "today" is behind us
    const floor = new Date(Date.now() - 86_400_000).toLocaleDateString("en-CA", { timeZone: "Africa/Nairobi" });

    const errors: NonNullable<EnquiryState["errors"]> = {};
    if (name.length < 2 || name.length > 120) errors.name = "Please enter your name.";
    if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Please enter a valid email.";
    if (phone && !/^[+\d][\d\s()-]{6,24}$/.test(phone)) errors.phone = "Check the phone number.";
    if (!Number.isInteger(adults) || adults < 1 || adults > 30) errors.adults = "Between 1 and 30.";
    if (!Number.isInteger(children) || children < 0 || children > 30) errors.children = "Between 0 and 30.";
    if (travelDate && (!isRealIsoDate(travelDate) || travelDate < floor)) errors.travel_date = "Pick a date in the future.";
    if (message.length > 2000) errors.message = "Please keep it under 2,000 characters.";

    let tourName: string | null = null;
    if (tour) {
        const t = tour.length <= 255 ? await getTour(tour) : null;
        if (t) tourName = t.name;
        else errors.tour = "That tour is no longer available. Please pick another.";
    }

    if (Object.keys(errors).length) return { ok: false, errors, values };

    const data = {
        name,
        email,
        phone: phone ? normalizePhone(phone) : null,
        tour_slug: tour || null,
        tour_name: tourName,
        travel_date: travelDate || null, // ISO, same format the bookings table uses
        flexible,
        adults,
        children,
        message: message || null,
        source: "website",
        status: "new",
    };

    try {
        await tablesDB.createRow({
            databaseId: process.env.APPWRITE_DATABASE_ID!,
            tableId: process.env.APPWRITE_ENQUIRIES_TABLE_ID!,
            rowId: ID.unique(),
            data,
        });
    } catch (e) {
        console.error("enquiry failed", e);
        return {
            ok: false,
            message: "Something went wrong sending your enquiry. Please try again in a moment.",
            values,
        };
    }

    // runs after the response is sent; a failed ping must never fail the enquiry
    // after(() => notifyTeam(data).catch(console.error));

    return { ok: true, name };
}