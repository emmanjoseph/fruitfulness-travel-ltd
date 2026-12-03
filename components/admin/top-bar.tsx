import React from 'react'
import { UserButton } from '@clerk/nextjs'
import { Button } from "@/components/ui/button";
import { BellDot } from "lucide-react";
import Greeting from "@/components/admin/greeting";

const TopBar = () => {
    return (
        <div className="px-4 py-2 flex items-center justify-between">
            <Greeting />
            <div className="flex space-x-2">
                <Button size="icon-lg" variant="secondary" className="cursor-pointer">
                    <BellDot />
                </Button>
                <UserButton />
            </div>
        </div>
    )
}
export default TopBar