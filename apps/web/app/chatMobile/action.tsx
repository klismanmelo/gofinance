"use server"

import { talkWithIAService } from "@/http/chat-ia"
import { ParsedTransactionSchema } from "@/schemas/parsed-transaction"
import z from "zod"

const ChatFormSchema = z.object({
    message: z.string().min(1),
})

export async function chatWithIA(formData: FormData) {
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
        const rawResponse = await talkWithIAService(message)

        const jsonResponse = JSON.parse(rawResponse)

        const parsedTransaction =
            ParsedTransactionSchema.safeParse(jsonResponse)

        if (!parsedTransaction.success) {
            console.error(parsedTransaction.error.format())

            return {
                success: false,
                error: "A IA retornou um formato inválido",
            }
        }

        return {
            success: true,
            data: parsedTransaction.data,
        }
    } catch (err) {
        console.error(err)

        return {
            success: false,
            error: "Erro ao processar mensagem",
        }
    }
}
