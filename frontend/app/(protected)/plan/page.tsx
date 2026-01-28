"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import StageGuard from "@/components/StageGuard"

export default function PlanPage() {
    const [lockedUni, setLockedUni] = useState<any>(null) // Mock

    // Mock initial state: No university locked yet, or maybe one?
    // For prototype demonstration, we can show a placeholder or a "Lock a university to see this" message

    const handleUnlock = () => {
        if (confirm("Are you sure? Unlocking will reset your application progress.")) {
            setLockedUni(null)
        }
    }

    return (
        <StageGuard requiredStage={1}>
            <div className="space-y-6">
                <h1 className="text-3xl font-bold">My Plan</h1>

                {!lockedUni ? (
                    <Card className="border-dashed border-2">
                        <CardHeader className="text-center">
                            <CardTitle>No University Locked</CardTitle>
                            <CardDescription>
                                You need to lock a university to view the application roadmap.
                                Go to <a href="/discover" className="text-blue-600 underline">Discover</a> to find and lock a university.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="flex justify-center pb-8">
                            <Button variant="secondary" onClick={() => setLockedUni({ name: "Demo University (Stanford)" })}>
                                [Prototype] Simulate Locking Stanford
                            </Button>
                        </CardContent>
                    </Card>
                ) : (
                    <>
                        <Card className="bg-green-50 border-green-200">
                            <CardHeader>
                                <div className="flex justify-between items-center">
                                    <div>
                                        <CardTitle>Locked Application: {lockedUni.name}</CardTitle>
                                        <CardDescription>Target Intake: Fall 2026</CardDescription>
                                    </div>
                                    <Button variant="destructive" size="sm" onClick={handleUnlock}>Unlock</Button>
                                </div>
                            </CardHeader>
                        </Card>

                        <div className="grid gap-6 md:grid-cols-2">
                            <Card>
                                <CardHeader><CardTitle>Documents Required</CardTitle></CardHeader>
                                <CardContent>
                                    <ul className="list-disc ml-4 space-y-2">
                                        <li>Transcripts (High School)</li>
                                        <li>Statement of Purpose (SOP)</li>
                                        <li>Letters of Recommendation (2)</li>
                                        <li>IELTS Score Report</li>
                                    </ul>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader><CardTitle>Timeline</CardTitle></CardHeader>
                                <CardContent>
                                    <ul className="space-y-4">
                                        <li className="flex gap-4">
                                            <div className="w-24 text-sm text-gray-500">Oct 15</div>
                                            <div className="font-medium">Early Action Deadline</div>
                                        </li>
                                        <li className="flex gap-4">
                                            <div className="w-24 text-sm text-gray-500">Jan 1</div>
                                            <div className="font-medium">Regular Decision</div>
                                        </li>
                                    </ul>
                                </CardContent>
                            </Card>
                        </div>
                    </>
                )}
            </div>
        </StageGuard>
    )
}
