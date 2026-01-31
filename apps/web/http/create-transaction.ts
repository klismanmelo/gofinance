import { cookies } from "next/headers"
import { apiClient } from "./api-client"

interface CreateTransactionRequest {
    name: string
    color?: string
    icon?: string
}

export async function createTransactionApi({
    name,
    color,
    icon,
}: CreateTransactionRequest) {
    const cookieStore = await cookies()
    const token = cookieStore.get("token_gofinance")?.value

    console.log("Payload:", { name, color, icon })
    console.log("Token:", token)

    if (!token) {
        throw new Error("Token não encontrado")
    }

    try {
        const response = await apiClient.post("categories", {
            headers: {
                Authorization: `Bearer ${token}`,
            },
            json: {
                name,
                color,
                icon,
            },
        })

        console.log("Status:", response.status)

        const result = await response.json()
        console.log("Result:", result)

        return result
    } catch (error: any) {
        console.error("❌ Erro na API:", error)

        // Se for ky
        if (error.response) {
            const text = await error.response.text()
            console.error("Response body:", text)
        }

        throw error
    }
}
