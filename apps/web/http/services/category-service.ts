import { getAllCategory } from "../get-all-category"

export async function resolveCategory(categoryName: string) {
    const categories = await getAllCategory()

    const normalized = categoryName.toLowerCase()

    const existing = categories.find(
        (c) => c.name.toLowerCase() === normalized
    )

    return {
        exists: !!existing,
        category: existing ?? null,
    }
}
