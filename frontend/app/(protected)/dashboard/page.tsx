"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import StageGuard from "@/components/StageGuard"
import { useAuth } from "@/context/AuthContext"

export default function DashboardPage() {
    const { user } = useAuth()

    if (!user) return null

    return (
        <StageGuard requiredStage={1}>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {/* Welcome & Stage */}
                <Card className="col-span-full">
                    <CardHeader>
                        <CardTitle>Welcome back, {user.full_name}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center gap-4">
                            <div className="text-sm text-gray-500">Current Stage:</div>
                            <div className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                                {user.journey_stage === 1 ? "Discovering Universities" : "Application Prep"}
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* AI Counsellor Call to Action */}
                <Card className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white">
                    <CardHeader>
                        <CardTitle>AI Counsellor</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="mb-4 text-sm opacity-90">
                            Get personalized university recommendations and assess your profile strength.
                        </p>
                        <Link href="/counsellor">
                            <Button variant="secondary" className="w-full">Chat Now</Button>
                        </Link>
                    </CardContent>
                </Card>

                {/* Profile Summary */}
                <Card>
                    <CardHeader>
                        <CardTitle>Profile Strength</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold text-green-600">Strong</div>
                        <p className="text-xs text-gray-500 mt-1">Based on GPA and GRE readiness.</p>
                    </CardContent>
                </Card>

                {/* To-Do List Preview */}
                <Card className="col-span-full lg:col-span-2">
                    <CardHeader>
                        <CardTitle>Action Items</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ul className="space-y-2">
                            <li className="flex items-center gap-2">
                                <input type="checkbox" className="rounded border-gray-300" />
                                <span className="text-sm">Complete Profile Information</span>
                            </li>
                            <li className="flex items-center gap-2">
                                <input type="checkbox" className="rounded border-gray-300" />
                                <span className="text-sm">Talk to AI Counsellor for initial list</span>
                            </li>
                        </ul>
                    </CardContent>
                </Card>
            </div>
        </StageGuard>
    )
}
