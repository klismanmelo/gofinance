import { apiClient } from './api-client'

interface SignInWithPasswordRequest {
    email: string
    password: string
}

interface SignInWithPasswordResponse {
    token: string
}

export async function signInWithPassword({
    email,
    password,
}: SignInWithPasswordRequest) {
    const result = await apiClient
        .post('session/password', {
            json: {
                email,
                password,
            },
        })
        .json<SignInWithPasswordResponse>()

    return result
}