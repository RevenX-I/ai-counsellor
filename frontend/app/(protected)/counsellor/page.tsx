"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import StageGuard from "@/components/StageGuard"

interface Message {
    role: "user" | "ai";
    content: string;
}

export default function CounsellorPage() {
    const [messages, setMessages] = useState<Message[]>([
        { role: "ai", content: "Hello! I am your AI Counsellor. I can help you find universities, check your profile strength, or answer questions about the process." }
    ])
    const [input, setInput] = useState("")
    const [loading, setLoading] = useState(false)

    const handleSend = async () => {
        if (!input.trim()) return

        const userMsg: Message = { role: "user", content: input }
        setMessages(prev => [...prev, userMsg])
        setInput("")
        setLoading(true)

        // Call Backend API
        try {
            const res = await fetch('http://localhost:8000/ai/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    message: userMsg.content,
                    history: messages.map(m => ({ role: m.role, parts: [m.content] })) // Gemini format
                })
            })

            if (!res.ok) throw new Error("Failed to fetch")

            const data = await res.json()
            const aiMsg: Message = { role: "ai", content: data.response }
            setMessages(prev => [...prev, aiMsg])
        } catch (error) {
            console.error(error)
            const errorMsg: Message = { role: "ai", content: "Sorry, I am having trouble connecting to the server. Please ensure the Backend is running on Port 8000." }
            setMessages(prev => [...prev, errorMsg])
        } finally {
            setLoading(false)
        }
    }

    return (
        <StageGuard requiredStage={1}>
            <div className="flex flex-col h-[calc(100vh-8rem)]">
                <h1 className="text-2xl font-bold mb-4">AI Counsellor</h1>

                <Card className="flex-1 flex flex-col overflow-hidden">
                    <CardHeader className="border-b bg-gray-50/50">
                        <CardTitle className="text-sm font-medium">Chat Session</CardTitle>
                    </CardHeader>
                    <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
                        {messages.map((m, i) => (
                            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-[80%] rounded-lg px-4 py-2 ${m.role === 'user'
                                    ? 'bg-indigo-600 text-white'
                                    : 'bg-gray-100 text-gray-900 dark:bg-gray-800 dark:text-gray-100'
                                    }`}>
                                    {m.content}
                                </div>
                            </div>
                        ))}
                        {loading && (
                            <div className="flex justify-start">
                                <div className="bg-gray-100 text-gray-500 rounded-lg px-4 py-2 text-sm italic">
                                    Thinking...
                                </div>
                            </div>
                        )}
                    </CardContent>
                    <CardFooter className="p-4 border-t">
                        <div className="flex w-full gap-2">
                            <Input
                                placeholder="Ask me anything..."
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                            />
                            <Button onClick={handleSend} disabled={loading}>Send</Button>
                        </div>
                    </CardFooter>
                </Card>
            </div>
        </StageGuard>
    )
}
