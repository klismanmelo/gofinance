import { cookies } from "next/headers"
import { apiClient } from "./api-client"

interface CreateCategoryRequest {
    name: string
    color?: string
    icon?: string
}

export async function createCategoryApi({
    name,
    color,
    icon,
}: CreateCategoryRequest) {
    const cookieStore = await cookies()
    const token = cookieStore.get("token_gofinance")?.value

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


        const result = await response.json()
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
