"use server"

import { cookies } from "next/headers"
import { apiClient } from "./api-client"

interface Transaction {
    id: string
    title: string
    description?: string
    amount: number
    type: "INCOME" | "EXPENSE"
    date: string // ISO string (JSON)
    categoryId?: string
}
export async function getAllTransaction(): Promise<Transaction[]> {
    const cookieStore = await cookies()
    const token = cookieStore.get("token_gofinance")?.value

    if (!token) {
        throw new Error("Token não encontrado")
    }

    try {

        const response = await apiClient.get("transactions", {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        })

        const result = await response.json<Transaction[]>()

        return result

    } catch (error: any) {
        console.error("❌ Erro na API:", error)

        if (error.response) {
            const text = await error.response.text()
            console.error("Response body:", text)
        }

        throw error
    }
}