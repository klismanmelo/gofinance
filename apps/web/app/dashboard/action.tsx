"use server"

import { createCategoryApi } from "@/http/create-category"
import z from "zod"


const categorySchema = z.object({
    name: z.string().min(1),
    color: z.string().optional(),
    icon: z.string().optional(),
})

export async function createCategoryAction(formData: FormData) {
    const parsed = categorySchema.safeParse(
        Object.fromEntries(formData)
    )

    if (!parsed.success) {
        return {
            success: false,
            errors: parsed.error.flatten().fieldErrors,
        }
    }

    const { name, color, icon } = parsed.data

    console.log('Aqui vai. ', name)

    try {
        await createCategoryApi({ name, color, icon })

        console.log('deu certo')
        return {
            success: true,
            message: "Categoria criada com sucesso",
        }
    } catch (error) {
        return {
            success: false,
            message: "Erro ao criar categoria",
        }
    }
}
