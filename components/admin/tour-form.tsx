"use client"

import Link from "next/link"
import { Controller, useFieldArray, useForm, type Control, type Path, type PathValue } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { ArrowDown, ArrowUp, Loader2, Plus, Trash2 } from "lucide-react"
import { cn } from "@/lib/utils"
import {
    Field,
    FieldDescription,
    FieldError,
    FieldGroup,
    FieldLabel,
    FieldLegend,
    FieldSet,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { saveTour } from "@/app/(admin)/admin/actions"
import { tourSchema, tourDefaults, type TourFormValues } from "@/lib/tour-schema"
import React, { useState } from "react"
import TourPreview from "@/components/admin/tour-preview"
import { display, serif, sans, mono as monoFont } from "@/lib/fonts"

const label =
    "font-[family-name:var(--font-mono)] text-xs font-medium uppercase leading-[1.4] tracking-[0.04em]"

const focusRing =
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff3d17]"

// borderless control that sits inside a grouped row
const bare =
    "border-0 bg-transparent px-0 font-[family-name:var(--font-sans)] text-[16px] text-[#efece4] shadow-none placeholder:text-[#efece4]/30 focus-visible:ring-0 focus-visible:ring-offset-0 dark:bg-transparent"

const panel = "overflow-hidden rounded-[4px] bg-[#22211e]"

type TextName = {
    [P in Path<TourFormValues>]: PathValue<TourFormValues, P> extends string ? P : never
}[Path<TourFormValues>]

function Section({
                     title,
                     footer,
                     children,
                 }: {
    title: string
    footer?: string
    children: React.ReactNode
}) {
    return (
        <FieldSet className="gap-2">
            <FieldLegend variant="label" className={cn(label, "mb-2 px-1 text-[#efece4]/60")}>
                {title}
            </FieldLegend>
            <FieldGroup className={cn(panel, "gap-0 divide-y divide-[#efece4]/15")}>
                {children}
            </FieldGroup>
            {footer && (
                <FieldDescription className={cn(label, "px-1 text-[#efece4]/50")}>
                    {footer}
                </FieldDescription>
            )}
        </FieldSet>
    )
}

type RowProps = {
    control: Control<TourFormValues>
    name: TextName
    label: string
    placeholder?: string
    required?: boolean
    rows?: number // textarea when set
    mono?: boolean
    numeric?: boolean
}

function FormRow({ control, name, label: text, placeholder, required, rows, mono, numeric }: RowProps) {
    return (
        <Controller
            name={name}
            control={control}
            render={({ field, fieldState }) => (
                <Field
                    data-invalid={fieldState.invalid}
                    className="gap-1.5 px-4 py-3.5 transition-colors focus-within:bg-[#efece4]/5 data-[invalid=true]:bg-[#ff3d17]/10 motion-reduce:transition-none"
                >
                    <FieldLabel htmlFor={field.name} className={cn(label, "text-[#efece4]/60")}>
                        {text}
                        {required && <span className="text-[#ff3d17]"> *</span>}
                    </FieldLabel>

                    {rows ? (
                        <Textarea
                            {...field}
                            id={field.name}
                            rows={rows}
                            placeholder={placeholder}
                            spellCheck={!mono}
                            aria-invalid={fieldState.invalid}
                            className={cn(
                                bare,
                                "min-h-0 resize-y leading-relaxed",
                                mono && "font-[family-name:var(--font-mono)] text-[13px]"
                            )}
                        />
                    ) : (
                        <Input
                            {...field}
                            id={field.name}
                            inputMode={numeric ? "numeric" : undefined}
                            placeholder={placeholder}
                            aria-invalid={fieldState.invalid}
                            autoComplete="off"
                            className={cn(bare, "h-7")}
                        />
                    )}

                    {fieldState.invalid && (
                        <FieldError
                            errors={[fieldState.error]}
                            className="font-[family-name:var(--font-mono)] text-xs text-[#ff3d17]"
                        />
                    )}
                </Field>
            )}
        />
    )
}

const alertBox = cn(
    label,
    "rounded-[4px] border border-[#ff3d17] bg-[#ff3d17]/10 px-4 py-3 text-[#efece4]"
)

/* ---------- form ---------- */

export default function TourForm({
                                     defaults,
                                     rowId,
                                 }: {
    defaults?: Partial<TourFormValues>
    rowId?: string // pass when editing
}) {
    const form = useForm<TourFormValues>({
        resolver: zodResolver(tourSchema),
        defaultValues: { ...tourDefaults, ...defaults },
    })
    const { control, handleSubmit, setError, formState } = form
    const { isSubmitting, submitCount, errors } = formState
    const errorCount = Object.keys(errors).length
    const editing = !!rowId
    const [formError, setFormError] = useState<string | null>(null)

    async function onSubmit(values: TourFormValues) {
        setFormError(null)
        const res = await saveTour(values, rowId)
        if (res?.formError) setFormError(res.formError)
        if (res?.error) {
            for (const [key, messages] of Object.entries(res.error)) {
                setError(key as keyof TourFormValues, { type: "server", message: messages?.[0] }, { shouldFocus: true })
            }
        }
    }

    const row = { control }

    return (
        <form
            noValidate // let zod show the messages instead of the browser bubbles
            onSubmit={handleSubmit(onSubmit)}
            className={`${display.variable} ${serif.variable} ${sans.variable} ${monoFont.variable} mx-auto grid max-w-6xl gap-8 pb-4 text-[#efece4] xl:grid-cols-[minmax(0,40rem)_minmax(0,1fr)]`}
        >
            <div className="min-w-0 space-y-8">
                <header className="flex flex-col gap-4">
                    <Link
                        href="/admin/tours"
                        className={cn(
                            label,
                            "w-fit text-[#efece4]/60 transition-colors hover:text-[#efece4]",
                            focusRing
                        )}
                    >
                        ← Tours
                    </Link>
                    <h1 className="font-[family-name:var(--font-display)] text-[56px] font-black uppercase leading-[0.9] tracking-[-0.01em] min-[810px]:text-[84px]">
                        {editing ? "Edit" : "New"}{" "}
                        <span className="font-[family-name:var(--font-serif)] text-[1.04em] font-normal normal-case italic text-[#ff3d17]">
                            itinerary
                        </span>
                    </h1>
                </header>

                {submitCount > 0 && errorCount > 0 && (
                    <div role="alert" className={alertBox}>
                        {errorCount === 1 ? "1 field needs attention" : `${errorCount} fields need attention`}
                    </div>
                )}
                {formError && (
                    <div role="alert" className={alertBox}>
                        {formError}
                    </div>
                )}

                <Section title="(01) — Basics">
                    <FormRow {...row} name="name" label="Tour name" placeholder="Mount Kenya Expedition" required />
                    <FormRow {...row} name="slug" label="Slug" placeholder="Optional, generated from the name" />
                    <FormRow {...row} name="type" label="Type" placeholder="adventure" required />
                    <FormRow {...row} name="duration" label="Duration" placeholder="7 Days / 6 Nights" />

                </Section>

                <Section
                    title="(02) — Transport & pricing"
                    footer="Price is per person for the whole tour. Leave a price empty to not offer that tier. “From” on cards is the lowest price."
                >
                    <FormRow {...row} name="transport_tiers.budget.vehicle" label="Budget · Vehicle" placeholder="Safari van" />
                    <FormRow {...row} name="transport_tiers.budget.price" label="Budget · Price per person (USD)" placeholder="1800" numeric />
                    <FormRow {...row} name="transport_tiers.luxury.vehicle" label="Luxury · Vehicle" placeholder="Land Cruiser 4x4" />
                    <FormRow {...row} name="transport_tiers.luxury.price" label="Luxury · Price per person (USD)" placeholder="2600" numeric />
                </Section>

                <Section title="(03) — Description">
                    <FormRow {...row} name="summary" label="Summary" placeholder="Shown on tour cards." rows={3} />
                    <FormRow {...row} name="overview" label="Overview" placeholder="What makes this journey special." rows={6} required />
                </Section>
                <Section title="(04) — Media" footer="One image per line in Gallery">
                    <FormRow {...row} name="cover_image" label="Cover image" placeholder="File ID or URL" required />
                    <FormRow {...row} name="gallery" label="Gallery" placeholder={"image-1\nimage-2"} rows={4} />
                </Section>

                <DailyProgram control={control} />

                <Section title="(06) — Details" footer="One item per line in every field">
                    <FormRow {...row} name="highlights" label="Highlights" placeholder={"Wildlife encounters\nMountain landscapes"} rows={3} />
                    <FormRow {...row} name="tags" label="Tags" placeholder={"Safari\nAdventure"} rows={3} />
                    <FormRow {...row} name="inclusions" label="Included" placeholder={"Accommodation\nTransport\nProfessional guide"} rows={3} />
                    <FormRow {...row} name="exclusions" label="Excluded" placeholder={"International flights\nTravel insurance"} rows={3} />
                    <FormRow {...row} name="accommodation" label="Accommodation" placeholder="Luxury safari lodge" rows={3} />
                    <FormRow {...row} name="best_season" label="Best season" placeholder={"January – March\nJune – October"} rows={3} />
                </Section>

                {/* Action bar: stays in view */}
                <div className="sticky bottom-0 -mx-4 border-t border-[#efece4]/15 bg-[#0d0d0b]/85 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl">
                    <div className="flex items-center justify-end gap-2">
                        <Link
                            href="/admin/tours"
                            className={cn(
                                "inline-flex h-11 items-center rounded-full border border-[#efece4]/30 px-5 font-[family-name:var(--font-sans)] text-sm font-medium tracking-[-0.01em] transition hover:border-[#efece4]",
                                focusRing
                            )}
                        >
                            Cancel
                        </Link>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className={cn(
                                "inline-flex h-11 items-center gap-2 rounded-full bg-[#efece4] px-6 font-[family-name:var(--font-sans)] text-sm font-medium tracking-[-0.01em] text-[#0d0d0b] transition",
                                "hover:bg-white active:scale-95 disabled:opacity-60 disabled:active:scale-100",
                                "motion-reduce:transition-none motion-reduce:active:scale-100",
                                focusRing
                            )}
                        >
                            {isSubmitting && <Loader2 className="size-4 animate-spin motion-reduce:animate-none" aria-hidden />}
                            {isSubmitting ? "Saving…" : editing ? "Save changes" : "Create itinerary"}
                        </button>
                    </div>
                </div>
            </div>

            <aside className="xl:sticky xl:top-4 xl:self-start">
                <TourPreview control={control} />
            </aside>
        </form>
    )
}

const iconBtn = cn(
    "flex size-9 items-center justify-center rounded-full border border-[#efece4]/20 text-[#efece4]/70 transition",
    "hover:border-[#efece4] hover:text-[#efece4] active:scale-90 disabled:opacity-30 disabled:hover:border-[#efece4]/20 disabled:hover:text-[#efece4]/70 disabled:active:scale-100",
    "motion-reduce:transition-none motion-reduce:active:scale-100",
    focusRing
)

function DailyProgram({ control }: { control: Control<TourFormValues> }) {
    const { fields, append, remove, move } = useFieldArray({ control, name: "daily_programs" })

    return (
        <FieldSet className="gap-2">
            <FieldLegend variant="label" className={cn(label, "mb-0 px-1 text-[#efece4]/60")}>
                (05) — Daily itinerary
            </FieldLegend>

            {fields.length === 0 && (
                <div className={cn(panel, "flex flex-col items-center gap-2 px-4 py-10 text-center")}>
                    <p className="font-[family-name:var(--font-serif)] text-[26px] italic leading-[1.1] text-[#efece4]/80">
                        No days yet
                    </p>
                    <p className={cn(label, "text-[#efece4]/50")}>Add the first day of the trip</p>
                </div>
            )}

            {fields.map((f, i) => (
                <div key={f.id} className={panel}>
                    <div className="flex items-center justify-between gap-3 px-4 py-3">
                        <h3 className="flex items-baseline gap-2.5">
                            <span className="font-[family-name:var(--font-display)] text-[40px] font-black leading-[0.85] tabular-nums text-[#ff3d17]">
                                {String(i + 1).padStart(2, "0")}
                            </span>
                            <span className={cn(label, "text-[#efece4]/60")}>Day</span>
                        </h3>
                        <div className="flex gap-1.5">
                            <button type="button" onClick={() => move(i, i - 1)} disabled={i === 0}
                                    aria-label={`Move day ${i + 1} up`} className={iconBtn}>
                                <ArrowUp className="size-4" />
                            </button>
                            <button type="button" onClick={() => move(i, i + 1)} disabled={i === fields.length - 1}
                                    aria-label={`Move day ${i + 1} down`} className={iconBtn}>
                                <ArrowDown className="size-4" />
                            </button>
                            <button type="button" onClick={() => remove(i)}
                                    aria-label={`Remove day ${i + 1}`}
                                    className={cn(iconBtn, "hover:border-[#ff3d17] hover:text-[#ff3d17]")}>
                                <Trash2 className="size-4" />
                            </button>
                        </div>
                    </div>

                    <FieldGroup className="gap-0 divide-y divide-[#efece4]/15 border-t border-[#efece4]/15">
                        <FormRow control={control} name={`daily_programs.${i}.title`} label="Title"
                                 placeholder="Giraffe Centre and Karen" required />
                        <FormRow control={control} name={`daily_programs.${i}.location`} label="Location"
                                 placeholder="Karen" />
                        <FormRow control={control} name={`daily_programs.${i}.description`} label="Description"
                                 placeholder="What the guests do this day." rows={3} required />
                    </FieldGroup>
                </div>
            ))}

            <button
                type="button"
                onClick={() => append({ title: "", location: "", description: "" })}
                className={cn(
                    label,
                    "flex h-12 items-center justify-center gap-2 rounded-[4px] border border-dashed border-[#efece4]/30 text-[#efece4] transition hover:border-[#ff3d17] hover:text-[#ff3d17] active:scale-[0.99] motion-reduce:transition-none motion-reduce:active:scale-100",
                    focusRing
                )}
            >
                <Plus className="size-4" aria-hidden /> Add day
            </button>
        </FieldSet>
    )
}