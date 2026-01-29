'use server'

import { signInWithPassword } from "@/http/sign-in-password";
import { z } from "zod";
import { cookies } from "next/headers";

const signInSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
});

export async function signInPasswordForm(data: FormData) {
    const parsed = signInSchema.safeParse(
        Object.fromEntries(data)
    );

    if (!parsed.success) {
        return {
            success: false,
            errors: parsed.error.flatten().fieldErrors,
        };
    }

    const { email, password } = parsed.data;

    try {
        const { token } = await signInWithPassword({ email, password });
        const setCookie = await cookies();

        // ✅ COOKIE É SETADO AQUI
        setCookie.set({
            name: "token_gofinance",
            value: token,
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            path: "/",
            maxAge: 60 * 60 * 24 * 7, // 7 dias
        });

        return { success: true };
    } catch {
        return { success: false, errors: "Invalid credentials" };
    }
}
