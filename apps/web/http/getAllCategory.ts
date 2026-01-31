"use server"

import { cookies } from "next/headers"
import { apiClient } from "./api-client"

interface Category {
    id: string
    name: string
    color?: string
    icon?: string
    createdAt: string
}

export async function getAllCategory(): Promise<Category[]> {
    const cookieStore = await cookies()
    const token = cookieStore.get("token_gofinance")?.value

    if (!token) {
        throw new Error("Token não encontrado")
    }

    try {
        const response = await apiClient.get("categories", {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        })

        console.log("Status:", response.status)

        const result = await response.json<Category[]>()
        console.log("Result:", result)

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
