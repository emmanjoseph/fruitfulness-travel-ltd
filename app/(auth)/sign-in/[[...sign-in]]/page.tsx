// app/(auth)/sign-in/[[...sign-in]]/page.tsx
import { Suspense } from 'react'
import { SignIn } from '@clerk/nextjs'

export default function Page() {
    return (
        <div className="flex min-h-screen items-center justify-center">
            <Suspense fallback={<p className="text-sm text-gray-500">Loading…</p>}>
                <SignIn />
            </Suspense>
        </div>
    )
}