"use server"

import { createTransactionApi } from "@/http/create-transaction"
import z from "zod"

const transactionSchema = z.object({
    title: z.string().min(1),
    description: z.string().optional(),
    amount: z.number().positive(),
    type: z.enum(["INCOME", "EXPENSE"]),
    date: z.string(),
    categoryId: z.string().uuid().optional(),
})

export type CreateTransactionInput = z.infer<typeof transactionSchema>

export async function createTransactionAction(data: CreateTransactionInput) {
    const parsed = transactionSchema.safeParse(data)

    if (!parsed.success) {
        return {
            success: false,
            errors: parsed.error.flatten().fieldErrors,
        }
    }

    try {
        await createTransactionApi(parsed.data)

        return {
            success: true,
        }
    } catch (error) {
        console.error(error)

        return {
            success: false,
            message: "Erro ao criar transação",
        }
    }
}
