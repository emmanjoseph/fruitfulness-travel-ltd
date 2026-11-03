"use server";

import { Client, ID, TablesDB } from "node-appwrite";

export type EnquiryState = {
    ok: boolean;
    name?: string;
    message?: string;
    errors?: Partial<Record<"name" | "email" | "phone" | "adults" | "children" | "travel_date" | "message", string>>;
    values?: Record<string, string>; // keeps what the user typed when validation fails
};

const client = new Client()
    .setEndpoint(process.env.APPWRITE_ENDPOINT!)
    .setProject(process.env.APPWRITE_PROJECT_ID!)
    .setKey(process.env.APPWRITE_API_KEY!);

const tablesDB = new TablesDB(client);

export async function submitEnquiry(_prev: EnquiryState, formData: FormData): Promise<EnquiryState> {
    if (formData.get("website")) return { ok: true }; // honeypot: bots fill the hidden field

    const values = Object.fromEntries(Array.from(formData.entries()).map(([k, v]) => [k, String(v)]));
    const text = (k: string) => (values[k] ?? "").trim();

    const name = text("name");
    const email = text("email");
    const phone = text("phone");
    const tour = text("tour");
    const travelDate = text("travel_date");
    const message = text("message");
    const flexible = values.flexible === "on";
    const adults = Number(text("adults"));
    const children = Number(text("children") || 0);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const errors: NonNullable<EnquiryState["errors"]> = {};
    if (name.length < 2) errors.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Please enter a valid email.";
    if (phone && !/^[+\d][\d\s()-]{6,24}$/.test(phone)) errors.phone = "Check the phone number.";
    if (!Number.isInteger(adults) || adults < 1 || adults > 30) errors.adults = "Between 1 and 30.";
    if (!Number.isInteger(children) || children < 0 || children > 30) errors.children = "Between 0 and 30.";
    if (travelDate) {
        const d = new Date(travelDate);
        if (Number.isNaN(d.getTime()) || d < today) errors.travel_date = "Pick a date in the future.";
    }
    if (message.length > 2000) errors.message = "Please keep it under 2,000 characters.";

    if (Object.keys(errors).length) return { ok: false, errors, values };

    try {
        await tablesDB.createRow({
            databaseId: process.env.APPWRITE_DATABASE_ID!,
            tableId: process.env.APPWRITE_ENQUIRIES_TABLE_ID!,
            rowId: ID.unique(),
            data: {
                name,
                email,
                phone: phone || null,
                tour_slug: tour || null,
                travel_date: travelDate || null,
                flexible,
                adults,
                children,
                message: message || null,
                status: "new",
            },
        });
    } catch (e) {
        console.error("enquiry failed", e);
        return {
            ok: false,
            message: "Something went wrong sending your enquiry. Please try again in a moment.",
            values,
        };
    }

    return { ok: true, name };
}