import z from "zod"

export const ParsedTransactionSchema = z.object({
    type: z.enum(["INCOME", "EXPENSE"]),
    amount: z.number().positive(),
    date: z.string(), // YYYY-MM-DD
    category: z.string(),
    description: z.string(),
    confidence: z.enum(["high", "medium", "low"]),
    ask_confirmation: z.literal(true),
})

export type ParsedTransaction = z.infer<
    typeof ParsedTransactionSchema
>
