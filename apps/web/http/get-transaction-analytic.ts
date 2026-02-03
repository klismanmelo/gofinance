"use server"

import { cookies } from "next/headers"
import { apiClient } from "./api-client"

export type Period = "7d" | "30d" | "month"

export interface TransactionAnalytics {
    period: Period
    total_expense: number
    categories: {
        categoryId: string
        total: number
        percentage: number
    }[]
}

export async function getTransactionAnalysis(
    period: "7d" | "30d" | "month"
): Promise<TransactionAnalytics> {
    const cookieStore = await cookies()
    const token = cookieStore.get("token_gofinance")?.value

    if (!token) {
        throw new Error("Token não encontrado")
    }

    const response = await apiClient(
        `transactions/analysis?period=${period}`,
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    )

    const result = await response.json<TransactionAnalytics>()

    return result
}