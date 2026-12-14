'use client'

import React, { useState } from 'react'
import { Mail, PhoneCall, Globe } from "lucide-react";
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"

const languages = [
    { value: 'en', label: 'English' },
    { value: 'sw', label: 'Kiswahili' },
    { value: 'fr', label: 'Français' },
    { value: 'de', label: 'Deutsch' },
]

const TopBar = () => {
    const [language, setLanguage] = useState('en')

    return (
        <div className={'py-2 bg-[#ff3d17] text-white'}>
            <div className="container mx-auto px-2 flex justify-between items-center">
                <div className="flex items-center space-x-5">
                    <div className={'flex items-center space-x-2'}>
                        <Mail size={16}/>
                        <p className="font-medium text-sm">
                            info@fruifulnesstravel.com
                        </p>
                    </div>

                    <div className={'flex items-center space-x-2'}>
                        <PhoneCall size={14}/>
                        <p className="font-medium text-sm">
                            07 xxx xxxx
                        </p>
                    </div>
                </div>

                {/* language dropdown */}
                <Select value={language} onValueChange={setLanguage}>
                    <SelectTrigger className="w-[140px] h-8 text-sm border-none shadow-none focus:ring-0">
                        <Globe size={14} className="mr-1 text-gray-600" />
                        <SelectValue placeholder="Language" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectGroup>
                            {languages.map((lang) => (
                                <SelectItem key={lang.value} value={lang.value}>
                                    {lang.label}
                                </SelectItem>
                            ))}
                        </SelectGroup>
                    </SelectContent>
                </Select>
            </div>
        </div>
    )
}
export default TopBar