"use client"

import { useEffect, useState } from "react"
import { useRouter, usePathname } from "next/navigation"

export function AuthGuard({ children }: { children: React.ReactNode }) {
    const router = useRouter()
    const pathname = usePathname()
    const [authorized, setAuthorized] = useState(false)

    useEffect(() => {
        // Check for auth token in localStorage
        const auth = localStorage.getItem("arcana_auth")

        if (!auth && pathname !== "/login") {
            router.push("/login")
        } else {
            setAuthorized(true)
        }
    }, [router, pathname])

    // Prevent flash of protected content
    if (!authorized && pathname !== "/login") {
        return null
    }

    return <>{children}</>
}
