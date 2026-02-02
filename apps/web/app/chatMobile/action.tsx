"use server"

import { talkWithIAService } from "@/http/chat-ia"
import { resolveCategory } from "@/http/services/category-service"
import { ParsedTransactionSchema } from "@/schemas/parsed-transaction"
import z from "zod"

const ChatFormSchema = z.object({
    message: z.string().min(1),
})

export async function chatWithIA(formData: FormData) {
    // 1️⃣ valida input
    const parsedForm = ChatFormSchema.safeParse(
        Object.fromEntries(formData)
    )

    if (!parsedForm.success) {
        return {
            success: false,
            error: "Mensagem inválida",
        }
    }

    const { message } = parsedForm.data

    try {
        // 2️⃣ chama IA (UMA VEZ)
        const rawResponse = await talkWithIAService(message)

        // 3️⃣ parse JSON da IA
        const aiJson = JSON.parse(rawResponse)

        // 4️⃣ valida estrutura da IA
        const parsedTransaction =
            ParsedTransactionSchema.safeParse(aiJson)

        if (!parsedTransaction.success) {
            console.error(
                "IA schema error:",
                parsedTransaction.error.format()
            )

            return {
                success: false,
                error: "A IA retornou um formato inválido",
            }
        }

        // 5️⃣ resolve categoria no backend
        const categoryResult = await resolveCategory(
            parsedTransaction.data.category
        )

        // 6️⃣ resposta enriquecida
        return {
            success: true,
            data: {
                ...parsedTransaction.data,
                category_exists: categoryResult.exists,
                existing_category: categoryResult.category,
            },
        }
    } catch (err) {
        console.error("CHAT IA ERROR:", err)

        return {
            success: false,
            error: "Erro ao processar mensagem",
        }
    }
}
