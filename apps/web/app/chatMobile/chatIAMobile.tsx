"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { signOut } from "../dashboard/signout"
import { chatWithIA } from "./action"
import { nanoid } from "nanoid"
import { formatAIResponse } from "./formatIAResposnse"

type ChatMessageUI = {
    id: string
    role: "user" | "assistant" | "loading"
    content: string
}

export default function ChatIAMobile() {
    const [messages, setMessages] = useState<ChatMessageUI[]>([])
    const [isLoading, setIsLoading] = useState(false)

    async function talkIA(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault()

        const form = event.currentTarget
        const formData = new FormData(form)
        const userMessage = String(formData.get("message") || "")

        if (!userMessage.trim()) return
        form.reset()

        setMessages((prev) => [
            ...prev,
            {
                id: nanoid(),
                role: "user",
                content: userMessage,
            },
            {
                id: "loading",
                role: "loading",
                content: "Pensando...",
            },
        ])

        setIsLoading(true)

        try {
            const response = await chatWithIA(formData)

            console.log("SERVER RESPONSE:", response)

            setMessages((prev) => {
                const withoutLoading = prev.filter(
                    (m) => m.role !== "loading"
                )

                if (!response || response.success !== true) {
                    return [
                        ...withoutLoading,
                        {
                            id: nanoid(),
                            role: "assistant",
                            content: response?.error ?? "Erro inesperado.",
                        },
                    ]
                }

                return [
                    ...withoutLoading,
                    {
                        id: nanoid(),
                        role: "assistant",
                        content: formatAIResponse(response.data),
                    },
                ]
            })
        } catch (err) {
            console.error("CLIENT ERROR:", err)

            setMessages((prev) => [
                ...prev.filter((m) => m.role !== "loading"),
                {
                    id: nanoid(),
                    role: "assistant",
                    content: "Erro inesperado no cliente.",
                },
            ])
        } finally {
            setIsLoading(false)
        }
    }


    return (
        <div className="h-screen bg-zinc-950 text-zinc-100">
            {/* Header */}
            <header className="fixed top-0 left-0 right-0 z-10 border-b border-zinc-800 bg-zinc-950 px-5 py-4">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-lg font-semibold">Oráculo</h1>
                        <p className="text-sm text-zinc-400">
                            IA reflexiva e filosófica
                        </p>
                    </div>

                    <form action={signOut}>
                        <Button variant="destructive" size="sm">
                            Sign out
                        </Button>
                    </form>
                </div>
            </header>

            {/* Chat */}
            <main className="pt-20 pb-24 h-full overflow-y-auto px-6 space-y-6">
                {messages.map((message) => {
                    if (message.role === "user") {
                        return (
                            <div
                                key={message.id}
                                className="flex items-start gap-3 justify-end"
                            >
                                <div className="max-w-xl rounded-2xl bg-indigo-600 px-4 py-3 text-sm">
                                    {message.content}
                                </div>
                                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-zinc-700 text-sm font-bold">
                                    Você
                                </div>
                            </div>
                        )
                    }

                    if (message.role === "loading") {
                        return (
                            <div key={message.id} className="flex items-start gap-3">
                                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold">
                                    AI
                                </div>
                                <div className="rounded-2xl bg-zinc-900 px-4 py-3 text-sm italic text-zinc-400 animate-pulse">
                                    {message.content}
                                </div>
                            </div>
                        )
                    }

                    return (
                        <div key={message.id} className="flex items-start gap-3">
                            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold">
                                AI
                            </div>
                            <div className="max-w-xl rounded-2xl bg-zinc-900 px-4 py-3 text-sm">
                                {message.content}
                            </div>
                        </div>
                    )
                })}
            </main>

            {/* Input */}
            <footer className="fixed bottom-0 left-0 right-0 border-t border-zinc-800 bg-zinc-950 px-6 py-4">
                <form className="flex items-center gap-3" onSubmit={talkIA}>
                    <input
                        type="text"
                        name="message"
                        placeholder="Digite sua mensagem..."
                        disabled={isLoading}
                        className="flex-1 rounded-xl bg-zinc-900 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-indigo-600 disabled:opacity-50"
                    />
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-medium hover:bg-indigo-500 transition disabled:opacity-50"
                    >
                        Enviar
                    </button>
                </form>
            </footer>
        </div>
    )
}
