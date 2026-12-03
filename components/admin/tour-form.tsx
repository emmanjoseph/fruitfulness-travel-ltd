"use client"

import Link from "next/link"
import {  Controller, useFieldArray, useForm, type Control, type Path, type PathValue  } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import {ArrowDown, ArrowUp, ChevronLeft, Loader2, Plus, Trash2} from "lucide-react"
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
import React, {useState} from "react";
import TourPreview from "@/components/admin/tour-preview";

const focusRing =
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500"

// borderless control that sits inside a grouped row
const bare =
    "border-0 bg-transparent px-0 text-[15px] shadow-none focus-visible:ring-0 dark:bg-transparent"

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
            <FieldLegend
                variant="label"
                className="mb-2 px-4 text-[13px] font-medium uppercase tracking-wide text-muted-foreground"
            >
                {title}
            </FieldLegend>
            <FieldGroup className="gap-0 divide-y divide-black/5 overflow-hidden rounded-[28px] bg-card ring-1 ring-black/5 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
                {children}
            </FieldGroup>
            {footer && <FieldDescription className="px-4 text-xs">{footer}</FieldDescription>}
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

function FormRow({ control, name, label, placeholder, required, rows, mono, numeric }: RowProps) {
    return (
        <Controller
            name={name}
            control={control}
            render={({ field, fieldState }) => (
                <Field
                    data-invalid={fieldState.invalid}
                    className="gap-1 px-4 py-3 transition-colors focus-within:bg-violet-50/60 data-[invalid=true]:bg-rose-50/60 motion-reduce:transition-none"
                >
                    <FieldLabel htmlFor={field.name} className="text-xs font-medium text-muted-foreground">
                        {label}
                        {required && <span className="text-rose-500"> *</span>}
                    </FieldLabel>

                    {rows ? (
                        <Textarea
                            {...field}
                            id={field.name}
                            rows={rows}
                            placeholder={placeholder}
                            spellCheck={!mono}
                            aria-invalid={fieldState.invalid}
                            className={cn(bare, "min-h-0 resize-y leading-relaxed focus-visible:ring-0 focus-visible:ring-offset-0", mono && "font-mono text-[13px]")}
                        />
                    ) : (
                        <Input
                            {...field}
                            id={field.name}
                            inputMode={numeric ? "numeric" : undefined}
                            placeholder={placeholder}
                            aria-invalid={fieldState.invalid}
                            autoComplete="off"
                            className={cn(bare, "h-7 focus-visible:ring-0 focus-visible:ring-offset-0")}
                        />
                    )}

                    {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
                </Field>
            )}
        />
    )
}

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
    const editing = !!rowId;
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
            className="mx-auto grid max-w-6xl gap-8 pb-4 xl:grid-cols-[minmax(0,40rem)_minmax(0,1fr)]"
        >
            <div className="min-w-0 space-y-8">
                <header className="space-y-3">
                    <Link
                        href="/admin/tours"
                        className={cn("-ml-1 inline-flex items-center rounded-md text-sm font-medium text-violet-600 hover:underline", focusRing)}
                    >
                        <ChevronLeft className="size-4" aria-hidden /> Tours
                    </Link>
                    <h1 className="text-3xl font-semibold tracking-tight">
                        {editing ? "Edit itinerary" : "New itinerary"}
                    </h1>
                </header>

                {submitCount > 0 && errorCount > 0 && (
                    <div role="alert" className="rounded-2xl bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700 ring-1 ring-rose-200">
                        {errorCount === 1 ? "1 field needs attention." : `${errorCount} fields need attention.`}
                    </div>
                )}
                {formError && (
                    <div role="alert" className="rounded-2xl bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700 ring-1 ring-rose-200">
                        {formError}
                    </div>
                )}

                <Section title="Basics">
                    <FormRow {...row} name="name" label="Tour name" placeholder="Mount Kenya Expedition" required />
                    <FormRow {...row} name="slug" label="Slug" placeholder="Optional, generated from the name" />
                    <FormRow {...row} name="type" label="Type" placeholder="adventure" required />
                    <FormRow {...row} name="price" label="Price (USD)" placeholder="2500" required numeric />
                    <FormRow {...row} name="duration" label="Duration" placeholder="7 Days / 6 Nights" />
                    <FormRow {...row} name="transport" label="Transport" placeholder="4x4 Safari Vehicle" />
                </Section>

                <Section title="Description">
                    <FormRow {...row} name="summary" label="Summary" placeholder="Shown on tour cards." rows={3} />
                    <FormRow {...row} name="overview" label="Overview" placeholder="What makes this journey special." rows={6} required />
                </Section>

                <Section title="Media" footer="One image per line in Gallery.">
                    <FormRow {...row} name="cover_image" label="Cover image" placeholder="File ID or URL" required />
                    <FormRow {...row} name="gallery" label="Gallery" placeholder={"image-1\nimage-2"} rows={4} />
                </Section>

                <DailyProgram control={control} />

                <Section title="Details" footer="One item per line in every field.">
                    <FormRow {...row} name="highlights" label="Highlights" placeholder={"Wildlife encounters\nMountain landscapes"} rows={3} />
                    <FormRow {...row} name="tags" label="Tags" placeholder={"Safari\nAdventure"} rows={3} />
                    <FormRow {...row} name="inclusions" label="Included" placeholder={"Accommodation\nTransport\nProfessional guide"} rows={3} />
                    <FormRow {...row} name="exclusions" label="Excluded" placeholder={"International flights\nTravel insurance"} rows={3} />
                    <FormRow {...row} name="accommodation" label="Accommodation" placeholder="Luxury safari lodge" rows={3} />
                    <FormRow {...row} name="best_season" label="Best season" placeholder={"January – March\nJune – October"} rows={3} />
                </Section>

                {/* Action bar: glass material, stays in view */}
                <div className="sticky bottom-0 -mx-4 border-t border-black/5 bg-background/80 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl">
                    <div className="flex items-center justify-end gap-2">
                        <Link
                            href="/admin/tours"
                            className={cn("flex h-11 items-center rounded-full px-5 text-sm font-semibold text-violet-600 transition hover:bg-violet-50", focusRing)}
                        >
                            Cancel
                        </Link>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className={cn(
                                "flex h-11 items-center gap-2 rounded-full bg-neutral-900 px-6 text-sm font-semibold text-white transition",
                                "hover:bg-neutral-800 active:scale-95 disabled:opacity-60 disabled:active:scale-100",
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


const iconBtn =
    "flex size-9 items-center justify-center rounded-full text-neutral-500 transition hover:bg-black/5 active:scale-90 disabled:opacity-30 disabled:hover:bg-transparent disabled:active:scale-100 motion-reduce:transition-none motion-reduce:active:scale-100 " +
    focusRing

function DailyProgram({ control }: { control: Control<TourFormValues> }) {
    const { fields, append, remove, move } = useFieldArray({ control, name: "daily_programs" })

    return (
        <FieldSet className="gap-2">
            <FieldLegend
                variant="label"
                className="mb-0 px-4 text-[13px] font-medium uppercase tracking-wide text-muted-foreground"
            >
                Daily itinerary
            </FieldLegend>

            {fields.length === 0 && (
                <div className="rounded-[28px] bg-card px-4 py-8 text-center ring-1 ring-black/5">
                    <p className="text-sm text-muted-foreground">No days yet. Add the first day of the trip.</p>
                </div>
            )}

            {fields.map((f, i) => (
                <div
                    key={f.id}
                    className="overflow-hidden rounded-[28px] bg-card ring-1 ring-black/5 shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
                >
                    <div className="flex items-center justify-between px-4 py-2">
                        <h3 className="text-sm font-semibold">Day {i + 1}</h3>
                        <div className="flex">
                            <button type="button" onClick={() => move(i, i - 1)} disabled={i === 0}
                                    aria-label={`Move day ${i + 1} up`} className={iconBtn}>
                                <ArrowUp className="size-4" />
                            </button>
                            <button type="button" onClick={() => move(i, i + 1)} disabled={i === fields.length - 1}
                                    aria-label={`Move day ${i + 1} down`} className={iconBtn}>
                                <ArrowDown className="size-4" />
                            </button>
                            <button type="button" onClick={() => remove(i)}
                                    aria-label={`Remove day ${i + 1}`} className={cn(iconBtn, "hover:text-rose-600")}>
                                <Trash2 className="size-4" />
                            </button>
                        </div>
                    </div>

                    <FieldGroup className="gap-0 divide-y divide-black/5 border-t border-black/5">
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
                    "flex h-12 items-center justify-center gap-2 rounded-[28px] bg-card text-sm font-semibold text-violet-600 ring-1 ring-black/5 transition hover:bg-violet-50 active:scale-[0.99] motion-reduce:transition-none motion-reduce:active:scale-100",
                    focusRing
                )}
            >
                <Plus className="size-4" aria-hidden /> Add day
            </button>


        </FieldSet>
    )
}