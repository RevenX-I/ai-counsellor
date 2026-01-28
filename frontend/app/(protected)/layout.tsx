"use client"

import Link from "next/link"
import { useAuth } from "@/context/AuthContext"
import { Button } from "@/components/ui/button"

export default function ProtectedLayout({ children }: { children: React.ReactNode }) {
    const { user, logout } = useAuth()

    return (
        <div className="flex min-h-screen w-full bg-gray-100 dark:bg-gray-900">
            {/* Sidebar */}
            <aside className="hidden w-64 flex-col border-r bg-white dark:bg-gray-800 lg:flex">
                <div className="flex h-14 items-center border-b px-4 font-bold text-lg">
                    AI Counsellor
                </div>
                <nav className="flex-1 overflow-y-auto py-4">
                    <ul className="space-y-1 px-2">
                        <li>
                            <Link href="/dashboard" className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-700">
                                Dashboard
                            </Link>
                        </li>
                        <li>
                            <Link href="/counsellor" className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-700">
                                AI Counsellor
                            </Link>
                        </li>
                        <li>
                            <Link href="/discover" className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-700">
                                Universities
                            </Link>
                        </li>
                        <li>
                            <Link href="/plan" className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-700">
                                My Plan
                            </Link>
                        </li>
                    </ul>
                </nav>
                <div className="border-t p-4">
                    <Button variant="ghost" className="w-full justify-start text-red-500" onClick={logout}>
                        Logout
                    </Button>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex flex-1 flex-col">
                <header className="flex h-14 items-center gap-4 border-b bg-white dark:bg-gray-800 px-6 lg:hidden">
                    <div className="font-bold">AI Counsellor</div>
                    {/* Mobile Sheet Trigger would go here */}
                </header>
                <main className="flex-1 p-4 md:p-6">
                    {children}
                </main>
            </div>
        </div>
    )
}
