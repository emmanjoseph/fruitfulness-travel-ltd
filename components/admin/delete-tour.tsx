
"use client"

import { useState, useTransition } from "react"
import { Loader2, Trash2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"

import { deleteTour } from "@/app/(admin)/admin/actions"

export default function DeleteTour({
                                       rowId,
                                       name,
                                   }: {
    rowId: string
    name: string
}) {
    const [open, setOpen] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [pending, startTransition] = useTransition()

    function confirmDelete() {
        setError(null)

        startTransition(async () => {
            try {
                await deleteTour(rowId)

                setOpen(false)
            } catch {
                setError("Couldn't delete this itinerary. Try again.")
            }
        })
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button
                    variant="ghost"
                    size="icon"
                    className="text-muted-foreground hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/30"
                >
                    <Trash2 className="size-4" />
                    <span className="sr-only">Delete itinerary</span>
                </Button>
            </DialogTrigger>

            <DialogContent className="sm:max-w-[420px]">
                <DialogHeader>
                    <div className="mb-2 flex size-11 items-center justify-center rounded-xl bg-rose-100 text-rose-600 dark:bg-rose-950/40">
                        <Trash2 className="size-5" />
                    </div>

                    <DialogTitle>Delete {name}</DialogTitle>

                    <DialogDescription>
                        This itinerary and all it's related data will permanently be deleted. This action cannot be undone.
                    </DialogDescription>
                </DialogHeader>

                {error && (
                    <p className="text-sm text-destructive">{error}</p>
                )}

                <DialogFooter className="gap-2">
                    <Button
                        variant="outline"
                        disabled={pending}
                        onClick={() => setOpen(false)}
                    >
                        Cancel
                    </Button>

                    <Button
                        variant="destructive"
                        disabled={pending}
                        onClick={confirmDelete}
                    >
                        {pending ? (
                            <>
                                <Loader2 className="mr-2 size-4 animate-spin" />
                                Deleting...
                            </>
                        ) : (
                            <>
                                <Trash2 className="mr-2 size-4" />
                                Delete itinerary
                            </>
                        )}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
