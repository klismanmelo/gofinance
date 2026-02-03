import { openai } from "../lib/openia"
import { ChatMessage } from "../types/chat"
import { financialAssistantPrompt } from "./prompts/prompts"

export async function talkWithIAService(
    content: string,
    history: ChatMessage[] = []
) {
    const today = new Date().toISOString().split("T")[0]
    const messages: ChatMessage[] = [
        {
            role: "system",
            content: financialAssistantPrompt(today)
        },
        ...history,
        {
            role: "user",
            content,
        },
    ]

    const completion = await openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages,
        temperature: 0,
    })

    const message = completion.choices[0]?.message?.content

    if (!message) {
        throw new Error("Resposta vazia da IA")
    }

    return message
}
