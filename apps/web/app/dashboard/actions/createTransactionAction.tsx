"use server"

import { createTransactionApi } from "@/http/create-transaction"
import { getAllCategory } from "@/http/getAllCategory"
import z from "zod"


const transactionSchema = z.object({
    type: z.enum(["income", "expense"]),
    amount: z.coerce.number().positive(),
    description: z.string().optional(),
    category: z.string().uuid().optional(),
})


export async function createTransactionAction(formData: FormData) {
    const parsed = transactionSchema.safeParse(
        Object.fromEntries(formData)
    )

    if (!parsed.success) {
        return {
            success: false,
            errors: parsed.error.flatten().fieldErrors,
        }
    }


    try {
        const result = await getAllCategory()
        console.log(result)
    } catch (error) {
        return {
            success: false,
            message: "Erro ao criar categoria",
        }
    }
}
