import "server-only"
import { Resend } from "resend"

export type EnquiryAlert = {
    id: string
    name: string
    email: string
    phone: string | null
    tour_name: string | null
    adults: number
    children: number
    travel_date: string | null // ISO datetime or date
    flexible: boolean
    message: string | null
}

const resend = new Resend(process.env.RESEND_API_KEY)

const list = (s?: string) => (s ?? "").split(",").map((x) => x.trim()).filter(Boolean)
const digits = (s: string) => s.replace(/\D/g, "")
// WhatsApp template values can't contain newlines or tabs
const flat = (s: string) => s.replace(/\s+/g, " ").trim().slice(0, 200)

const guests = (e: EnquiryAlert) =>
    `${e.adults} adult${e.adults === 1 ? "" : "s"}` +
    (e.children ? `, ${e.children} child${e.children === 1 ? "" : "ren"}` : "")

const when = (e: EnquiryAlert) => {
    if (!e.travel_date) return e.flexible ? "Flexible" : "Not given"
    const d = new Date(`${e.travel_date.slice(0, 10)}T00:00:00Z`).toLocaleDateString("en-KE", {
        day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
    })
    return e.flexible ? `${d} (flexible)` : d
}

async function sendEmail(e: EnquiryAlert) {
    const to = list(process.env.ADMIN_EMAILS)
    if (!to.length) return

    const wa = e.phone
        ? `https://wa.me/${digits(e.phone)}?text=${encodeURIComponent(
            `Hi ${e.name.split(" ")[0]}, thanks for your enquiry${e.tour_name ? ` about ${e.tour_name}` : ""}. `
        )}`
        : null

    // plain text on purpose: the client's input is never rendered as HTML
    const text = [
        `New enquiry from ${e.name}`,
        e.tour_name ? `Tour: ${e.tour_name}` : "Tour: not chosen",
        `Guests: ${guests(e)}`,
        `Travel: ${when(e)}`,
        `Email: ${e.email}`,
        e.phone ? `Phone: ${e.phone}` : null,
        e.message ? `\nMessage:\n${e.message}` : null,
        wa ? `\nReply on WhatsApp:\n${wa}` : null,
        `\nOpen: ${process.env.NEXT_PUBLIC_SITE_URL}/admin/enquiries/${e.id}`,
    ].filter(Boolean).join("\n")

    // Resend returns { error } instead of throwing
    const { error } = await resend.emails.send({
        from: process.env.NOTIFY_EMAIL_FROM!,
        to,
        replyTo: e.email,
        subject: `New enquiry: ${e.name}${e.tour_name ? ` · ${e.tour_name}` : ""}`,
        text,
    })
    if (error) throw new Error(`Resend: ${error.message}`)
}

async function sendWhatsApp(e: EnquiryAlert) {
    const numbers = list(process.env.WHATSAPP_ADMIN_NUMBERS).map(digits).filter(Boolean)
    if (!numbers.length || !process.env.WHATSAPP_TOKEN) return

    const params = [e.name, e.tour_name ?? "no tour chosen yet", guests(e), when(e)].map(flat)
    const url = `https://graph.facebook.com/${process.env.WHATSAPP_API_VERSION ?? "v23.0"}/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`

    const results = await Promise.allSettled(
        numbers.map(async (to) => {
            const res = await fetch(url, {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}`,
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    messaging_product: "whatsapp",
                    to, // digits only, no "+"
                    type: "template",
                    template: {
                        name: process.env.WHATSAPP_TEMPLATE ?? "new_enquiry",
                        language: { code: process.env.WHATSAPP_TEMPLATE_LANG ?? "en_US" },
                        components: [{ type: "body", parameters: params.map((text) => ({ type: "text", text })) }],
                    },
                }),
            })
            if (!res.ok) throw new Error(`WhatsApp ${to}: ${res.status} ${await res.text()}`)
        })
    )
    const failed = results.filter((r): r is PromiseRejectedResult => r.status === "rejected")
    if (failed.length) throw new Error(failed.map((f) => String(f.reason)).join(" | "))
}

/** Never throws: a failed alert must not fail the enquiry. */
export async function notifyTeam(e: EnquiryAlert) {
    const results = await Promise.allSettled([sendEmail(e), sendWhatsApp(e)])
    for (const r of results) if (r.status === "rejected") console.error("notify failed:", r.reason)
}