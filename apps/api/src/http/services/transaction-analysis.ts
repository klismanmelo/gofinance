import { getUserTransactions } from "./transaction-service"

type Period = "7d" | "30d" | "month"

export async function getTransactionAnalysis({
    userId,
    period,
}: {
    userId: string
    period: Period
}) {
    const now = new Date()
    let from: Date | undefined

    if (period === "7d") {
        from = new Date(now)
        from.setDate(now.getDate() - 7)
    }

    if (period === "30d") {
        from = new Date(now)
        from.setDate(now.getDate() - 30)
    }

    if (period === "month") {
        from = new Date(now.getFullYear(), now.getMonth(), 1)
    }

    const transactions = await getUserTransactions({
        userId,
        from,
        to: now,
    })

    const expenses = transactions.filter(
        (t) => t.type === "EXPENSE"
    )

    const totalExpense = expenses.reduce(
        (sum, t) => sum + Number(t.amount),
        0
    )

    const byCategory = expenses.reduce((acc, t) => {
        const key = t.categoryId ?? "uncategorized"
        acc[key] = (acc[key] || 0) + Number(t.amount)
        return acc
    }, {} as Record<string, number>)

    return {
        period,
        total_expense: totalExpense,
        categories: Object.entries(byCategory).map(
            ([categoryId, total]) => ({
                categoryId,
                total,
                percentage:
                    totalExpense > 0
                        ? +(total / totalExpense * 100).toFixed(1)
                        : 0,
            })
        ),
    }
}
