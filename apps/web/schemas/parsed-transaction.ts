import z from "zod"

export const ParsedTransactionSchema = z.object({
    type: z.enum(["INCOME", "EXPENSE"]),
    amount: z.number().positive(),
    date: z.string(),
    category: z.string(),
    description: z.string(),
    confidence: z.enum(["high", "medium", "low"]),

    // 🔥 novos campos
    category_confidence: z.enum(["high", "medium", "low"]),
    suggest_new_category: z.boolean(),

    ask_confirmation: z.literal(true),
})

export type ParsedTransaction = z.infer<
    typeof ParsedTransactionSchema
>
