"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { useActionState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { submitEnquiry, type EnquiryState } from "@/app/enquiry/actions";
import {Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue} from "@/components/ui/select";

const input =
    "w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/40 focus:border-white/60";

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: ReactNode }) {
    return (
        <div>
            <label htmlFor={id} className="mb-2 block text-xs font-semibold uppercase text-white/60">{label}</label>
            {children}
            {error && <p id={`${id}-error`} role="alert" className="mt-1 text-xs text-red-400">{error}</p>}
        </div>
    );
}

export default function EnquiryForm({
                                        tours,
                                        defaultTour,
                                    }: {
    tours: { slug: string; name: string }[];
    defaultTour?: string;
}) {
    const [state, action, pending] = useActionState<EnquiryState, FormData>(submitEnquiry, { ok: false });
    const err = state.errors ?? {};
    const v = state.values ?? {};

    if (state.ok) {
        return (
            <div className="space-y-6 rounded-[32px] bg-white/5 p-8 md:p-12">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-black">
          <Check size={22} />
        </span>
                <h2 className="text-3xl font-semibold tracking-tight">
                    Thank you{state.name ? `, ${state.name.split(" ")[0]}` : ""}.
                </h2>
                <p className="max-w-md text-white/70">
                    We&apos;ve received your enquiry and will get back to you by email.
                </p>
                <Link href="/tours" className="inline-flex items-center gap-1 text-sm font-semibold underline underline-offset-4">
                    Keep exploring tours <ArrowUpRight size={16} />
                </Link>
            </div>
        );
    }

    return (
        <form action={action} className="space-y-6">
            {/* honeypot */}
            <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px]" />

            <Field id="tour" label="Tour">
                <Select
                    name="tour"
                    defaultValue={v.tour ?? defaultTour ?? ""}
                >
                    <SelectTrigger id="tour" className={input}>
                        <SelectValue placeholder="Select a tour" />
                    </SelectTrigger>

                    <SelectContent>
                        <SelectGroup>
                            <SelectItem value="not-sure">
                                Not sure yet, help me choose
                            </SelectItem>

                            {tours.map((t) => (
                                <SelectItem key={t.slug} value={t.slug}>
                                    {t.name}
                                </SelectItem>
                            ))}
                        </SelectGroup>
                    </SelectContent>
                </Select>
            </Field>

            <div className="grid gap-6 sm:grid-cols-2">
                <Field id="name" label="Full name" error={err.name}>
                    <input id="name" name="name" required autoComplete="name" defaultValue={v.name} className={input} placeholder="Jane Doe" />
                </Field>
                <Field id="email" label="Email" error={err.email}>
                    <input id="email" name="email" type="email" required autoComplete="email" defaultValue={v.email} className={input} placeholder="you@example.com" />
                </Field>
            </div>

            <Field id="phone" label="WhatsApp / phone (optional)" error={err.phone}>
                <input id="phone" name="phone" type="tel" autoComplete="tel" defaultValue={v.phone} className={input} placeholder="+254 700 000 000" />
            </Field>

            <div className="grid gap-6 sm:grid-cols-[1.4fr_1fr_1fr]">
                <Field id="travel_date" label="Preferred start date" error={err.travel_date}>
                    <input id="travel_date" name="travel_date" type="date" defaultValue={v.travel_date} className={`${input} [color-scheme:dark]`} />
                </Field>
                <Field id="adults" label="Adults" error={err.adults}>
                    <input id="adults" name="adults" type="number" min={1} max={30} defaultValue={v.adults ?? "2"} className={input} />
                </Field>
                <Field id="children" label="Children" error={err.children}>
                    <input id="children" name="children" type="number" min={0} max={30} defaultValue={v.children ?? "0"} className={input} />
                </Field>
            </div>

            <label className="flex items-center gap-3 text-sm text-white/70">
                <input type="checkbox" name="flexible" defaultChecked={v.flexible === "on"} className="h-4 w-4 accent-white" />
                My dates are flexible
            </label>

            <Field id="message" label="Anything we should know? (optional)" error={err.message}>
        <textarea
            id="message"
            name="message"
            rows={5}
            defaultValue={v.message}
            className={input}
            placeholder="Interests, budget, celebrations, mobility needs…"
        />
            </Field>

            {state.message && <p className="text-sm text-red-400">{state.message}</p>}

            <button
                type="submit"
                disabled={pending}
                className="flex items-center gap-1 rounded-full bg-white px-8 py-4 text-sm font-semibold text-black transition hover:scale-105 active:scale-95 disabled:opacity-60"
            >
                {pending ? "Sending…" : "Send enquiry"} {!pending && <ArrowUpRight size={16} />}
            </button>
        </form>
    );
}