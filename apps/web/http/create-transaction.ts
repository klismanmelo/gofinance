import { cookies } from "next/headers"
import { apiClient } from "./api-client"

interface CreateTransactionRequest {
    title: string
    description?: string
    amount: number
    type: "INCOME" | "EXPENSE"
    date: string
    categoryId?: string
}

export async function createTransactionApi(data: CreateTransactionRequest) {
    const cookieStore = await cookies()
    const token = cookieStore.get("token_gofinance")?.value

    if (!token) {
        throw new Error("Token não encontrado")
    }

    try {
        const response = await apiClient.post("transaction", {
            headers: {
                Authorization: `Bearer ${token}`,
            },
            json: data,
        })

        return await response.json()
    } catch (error: any) {
        console.error("❌ Erro ao criar transação:", error)

        if (error.response) {
            const text = await error.response.text()
            console.error("Response body:", text)
        }

        throw error
    }
}
