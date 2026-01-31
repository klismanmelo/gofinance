import { apiClient } from "./api-client"

interface CreateUserRequest {
    username: string
    email: string
    password: string
}

interface CreateUserResponse {
    token: string
}

export async function createUserApi({
    username,
    email,
    password,
}: CreateUserRequest) {
    try {
        const response = await apiClient.post("users", {
            json: {
                username,
                email,
                password,
            },
        })

        const result: CreateUserResponse = await response.json()
        console.log("Resposta fetch ", result)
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
