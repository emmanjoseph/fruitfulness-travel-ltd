import type { Metadata } from 'next'
import React, { Suspense } from 'react'
import { auth } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import TopBar from "@/components/admin/top-bar";
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/admin/side-bar";
import {TooltipProvider} from "@/components/ui/tooltip";

export const metadata: Metadata = {
    title: 'Admin | Fruitfulness Travel',
    robots: { index: false, follow: false },
}

async function AdminGuard({ children }: { children: React.ReactNode }) {
    const { userId, sessionClaims } = await auth()
    if (!userId) redirect('/sign-in')
    if (sessionClaims?.metadata?.role !== 'admin') redirect('/')
    return <>{children}</>
}
export default function AdminLayout({ children }: { children: React.ReactNode }) {
    return (
        <SidebarProvider
            style={
                {
                    "--sidebar-width": "calc(var(--spacing) * 72)",
                    "--header-height": "calc(var(--spacing) * 12)",
                } as React.CSSProperties
            }
        >
            <TooltipProvider>
                <AppSidebar />
                <SidebarInset>
                    <header className="flex items-center gap-2 px-2">
                        <SidebarTrigger />
                        <div className="flex-1">
                            <TopBar />
                        </div>
                    </header>
                    <main className="min-w-0 flex-1 px-4 pb-10 text-neutral-900">
                        <Suspense fallback={<p className="text-sm text-neutral-400">Loading…</p>}>
                            <AdminGuard>{children}</AdminGuard>
                        </Suspense>
                    </main>
                </SidebarInset>
            </TooltipProvider>
        </SidebarProvider>
    )
}