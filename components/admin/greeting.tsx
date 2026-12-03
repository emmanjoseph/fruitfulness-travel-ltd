"use client"

import { useEffect, useState } from "react"

const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return "Good morning"
    if (hour < 18) return "Good afternoon"
    return "Good evening"
}

export default function Greeting() {
    const [greeting, setGreeting] = useState("Welcome")

    useEffect(() => {
        setGreeting(getGreeting())
    }, [])

    return <h1 className="text-base font-semibold">{greeting}</h1>
}