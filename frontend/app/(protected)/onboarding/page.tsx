"use client"

import StageGuard from "@/components/StageGuard"
import OnboardingWizard from "@/components/OnboardingWizard"

export default function OnboardingPage() {
    return (
        <StageGuard requireOnboarding={false}>
            {/* We set requireOnboarding=false because this IS the onboarding page */}
            <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
                <div className="container mx-auto">
                    <h1 className="text-3xl font-bold text-center mb-10">Let's Build Your Profile</h1>
                    <OnboardingWizard />
                </div>
            </div>
        </StageGuard>
    )
}
