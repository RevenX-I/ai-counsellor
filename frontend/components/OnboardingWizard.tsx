"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useRouter } from "next/navigation"
import { useAuth } from "@/context/AuthContext"

const STEPS = ["Academic Background", "Study Goals", "Budget & Readiness"]

export default function OnboardingWizard() {
    const { completeOnboarding } = useAuth()
    const [currentStep, setCurrentStep] = useState(0)
    const [formData, setFormData] = useState<any>({})
    const router = useRouter()

    const handleNext = () => {
        if (currentStep < STEPS.length - 1) {
            setCurrentStep(prev => prev + 1)
        } else {
            handleSubmit()
        }
    }

    const handleSubmit = async () => {
        // TODO: Submit to /api/onboarding
        console.log("Submitting:", formData)

        // Critical: Update context so StageGuard allows access to Dashboard
        completeOnboarding()

        router.push("/dashboard")
    }

    const updateData = (field: string, value: any) => {
        setFormData((prev: any) => ({ ...prev, [field]: value }))
    }

    return (
        <div className="w-full max-w-2xl mx-auto p-4">
            <div className="mb-8">
                <div className="flex justify-between mb-2 text-sm font-medium">
                    <span>Step {currentStep + 1} of {STEPS.length}</span>
                    <span>{Math.round(((currentStep + 1) / STEPS.length) * 100)}%</span>
                </div>
                <Progress value={((currentStep + 1) / STEPS.length) * 100} className="h-2" />
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>{STEPS[currentStep]}</CardTitle>
                    <CardDescription>
                        {currentStep === 0 && "Let's start with your current education details."}
                        {currentStep === 1 && "Where and what do you want to study?"}
                        {currentStep === 2 && "Let's plan your finances and exam readiness."}
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {currentStep === 0 && (
                        <>
                            <div className="space-y-2">
                                <Label>Current Education Level</Label>
                                <Select onValueChange={(v) => updateData("education_level", v)}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select level" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="high_school">High School</SelectItem>
                                        <SelectItem value="undergrad">Undergraduate</SelectItem>
                                        <SelectItem value="grad">Graduate</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label>GPA / Percentage</Label>
                                <Input placeholder="3.8 or 85%" onChange={(e) => updateData("gpa", e.target.value)} />
                            </div>
                        </>
                    )}

                    {currentStep === 1 && (
                        <>
                            <div className="space-y-2">
                                <Label>Target Degree</Label>
                                <Select onValueChange={(v) => updateData("target_degree", v)}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select degree" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="bachelors">Bachelor's</SelectItem>
                                        <SelectItem value="masters">Master's</SelectItem>
                                        <SelectItem value="mba">MBA</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label>Preferred Country</Label>
                                <Select onValueChange={(v) => updateData("country", v)}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select country" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="usa">USA</SelectItem>
                                        <SelectItem value="uk">UK</SelectItem>
                                        <SelectItem value="canada">Canada</SelectItem>
                                        <SelectItem value="australia">Australia</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </>
                    )}

                    {currentStep === 2 && (
                        <>
                            <div className="space-y-2">
                                <Label>Budget per Year (USD)</Label>
                                <Input type="number" placeholder="20000" onChange={(e) => updateData("budget", e.target.value)} />
                            </div>
                            <div className="space-y-2">
                                <Label>Have you taken IELTS/TOEFL?</Label>
                                <Select onValueChange={(v) => updateData("ielts_status", v)}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select status" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="not_started">Not Started</SelectItem>
                                        <SelectItem value="planned">Planned</SelectItem>
                                        <SelectItem value="completed">Completed</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </>
                    )}
                </CardContent>
                <CardFooter className="flex justify-between">
                    <Button variant="outline" onClick={() => setCurrentStep(prev => Math.max(0, prev - 1))} disabled={currentStep === 0}>
                        Back
                    </Button>
                    <Button onClick={handleNext}>
                        {currentStep === STEPS.length - 1 ? "Complete Profile" : "Next"}
                    </Button>
                </CardFooter>
            </Card>
        </div>
    )
}
