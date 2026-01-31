'use server'

import { createUserApi } from "@/http/sign-up-password";
import { z } from "zod";
import { cookies } from "next/headers";

const signUpSchema = z.object({
    username: z.string(),
    email: z.string().email(),
    password: z.string().min(6),
});

export async function signUpPasswordForm(data: FormData) {
    const parsed = signUpSchema.safeParse(
        Object.fromEntries(data)
    );

    if (!parsed.success) {
        return {
            success: false,
            errors: parsed.error.flatten().fieldErrors,
        };
    }

    const { username, email, password } = parsed.data;

    try {
        const { token } = await createUserApi({ username, email, password });
        console.log("Resposta action: ", token)
        return token;
    } catch {
        return { success: false, errors: "Invalid credentials" };
    }
}
