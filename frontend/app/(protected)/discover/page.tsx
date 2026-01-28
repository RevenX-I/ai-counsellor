"use client"

import { useState, useEffect } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import StageGuard from "@/components/StageGuard"

interface University {
    id: number;
    name: string;
    country: string;
    tuition_fee: number;
    ranking: number;
    acceptance_rate: number;
    category?: string;
    description: string;
}

export default function DiscoverPage() {
    const [universities, setUniversities] = useState<University[]>([])
    const [search, setSearch] = useState("")
    const [countryFilter, setCountryFilter] = useState("all")
    const [loading, setLoading] = useState(false)

    // Mock fetch for prototype
    const fetchUniversities = async () => {
        setLoading(true)
        // In real app, call API with query params
        // const res = await fetch(`/api/universities?search=${search}&country=${countryFilter}`)

        // Simulating API delay and data
        setTimeout(() => {
            const mockData: University[] = [
                { id: 1, name: "Stanford University", country: "USA", tuition_fee: 60000, ranking: 3, acceptance_rate: 0.04, category: "Dream", description: "Top-tier private research university." },
                { id: 2, name: "Arizona State University", country: "USA", tuition_fee: 30000, ranking: 150, acceptance_rate: 0.88, category: "Safe", description: "Public research university." },
                { id: 3, name: "University of Toronto", country: "Canada", tuition_fee: 45000, ranking: 21, acceptance_rate: 0.43, category: "Target", description: "Leading Canadian university." }
            ]

            let filtered = mockData
            if (search) filtered = filtered.filter(u => u.name.toLowerCase().includes(search.toLowerCase()))
            if (countryFilter !== "all") filtered = filtered.filter(u => u.country.toLowerCase() === countryFilter.toLowerCase())

            setUniversities(filtered)
            setLoading(false)
        }, 500)
    }

    useEffect(() => {
        fetchUniversities()
    }, [search, countryFilter])

    return (
        <StageGuard requiredStage={1}>
            <div className="space-y-6">
                <div className="flex flex-col gap-4 md:flex-row md:items-end justify-between">
                    <div>
                        <h1 className="text-3xl font-bold">Discover Universities</h1>
                        <p className="text-gray-500">Find the best fit for your profile and budget.</p>
                    </div>
                    <div className="flex gap-2 w-full md:w-auto">
                        <Input
                            placeholder="Search universities..."
                            className="w-full md:w-64"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                        <Select value={countryFilter} onValueChange={setCountryFilter}>
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Country" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Countries</SelectItem>
                                <SelectItem value="usa">USA</SelectItem>
                                <SelectItem value="canada">Canada</SelectItem>
                                <SelectItem value="uk">UK</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                {loading ? (
                    <div className="text-center py-10">Loading universities...</div>
                ) : (
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {universities.map(uni => (
                            <Card key={uni.id} className="flex flex-col">
                                <CardHeader>
                                    <div className="flex justify-between items-start">
                                        <div className="space-y-1">
                                            <CardTitle>{uni.name}</CardTitle>
                                            <CardDescription>{uni.country}</CardDescription>
                                        </div>
                                        {uni.category && (
                                            <div className={`px-2 py-1 text-xs rounded-full font-medium border ${uni.category === 'Dream' ? 'bg-purple-100 text-purple-700 border-purple-200' :
                                                    uni.category === 'Target' ? 'bg-blue-100 text-blue-700 border-blue-200' :
                                                        'bg-green-100 text-green-700 border-green-200'
                                                }`}>
                                                {uni.category}
                                            </div>
                                        )}
                                    </div>
                                </CardHeader>
                                <CardContent className="flex-1">
                                    <p className="text-sm text-gray-600 mb-4">{uni.description}</p>
                                    <div className="grid grid-cols-2 gap-2 text-sm">
                                        <div>
                                            <span className="text-gray-500 block">Tuition</span>
                                            <span className="font-medium">${uni.tuition_fee.toLocaleString()}</span>
                                        </div>
                                        <div>
                                            <span className="text-gray-500 block">Ranking</span>
                                            <span className="font-medium">#{uni.ranking}</span>
                                        </div>
                                        <div>
                                            <span className="text-gray-500 block">Acceptance</span>
                                            <span className="font-medium">{(uni.acceptance_rate * 100).toFixed(0)}%</span>
                                        </div>
                                    </div>
                                </CardContent>
                                <CardFooter>
                                    <Button className="w-full" variant="outline">Add to Shortlist</Button>
                                </CardFooter>
                            </Card>
                        ))}
                    </div>
                )}
            </div>
        </StageGuard>
    )
}
