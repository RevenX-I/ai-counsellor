"use client"

import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

interface StageGuardProps {
    children: React.ReactNode;
    requiredStage?: number; // Minimum stage required, optional
    requireOnboarding?: boolean;
}

export default function StageGuard({ children, requiredStage = 0, requireOnboarding = true }: StageGuardProps) {
    const { user, isLoading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!isLoading) {
            if (!user) {
                router.push('/login');
                return;
            }

            // Enforce onboarding
            if (requireOnboarding && !user.is_onboarded && user.journey_stage === 0) {
                // Allow them to be on onboarding page, but block others
                // This logic must be handled carefully in the Onboarding page itself or here.
                // For now, if we are wrapping a dashboard, redirect to onboarding.
            }

            // Enforce stage
            if (user.journey_stage < requiredStage) {
                // Redirect based on current stage
                if (user.journey_stage === 0) router.push('/onboarding');
                else if (user.journey_stage === 1) router.push('/dashboard');
                // etc.
            }
        }
    }, [user, isLoading, router, requiredStage, requireOnboarding]);

    if (isLoading) {
        return (
            <div className="flex h-screen w-full items-center justify-center">
                <div className="text-xl font-semibold animate-pulse">Loading AI Counsellor...</div>
            </div>
        );
    }

    if (!user) return null; // Will redirect

    return <>{children}</>;
}
