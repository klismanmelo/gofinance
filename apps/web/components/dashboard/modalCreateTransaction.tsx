"use client"

import { useEffect, useState, useTransition } from "react"
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { createTransactionAction } from "@/app/dashboard/actions/createTransactionAction"
import { Loader2 } from "lucide-react"
import { Label } from "../ui/label"
import { getAllCategory } from "@/http/get-all-category"

interface Category {
    id: string
    name: string
    color?: string
    icon?: string
    createdAt: string
}

interface CreateTransactionPayload {
    title: string
    description?: string
    amount: number
    type: "INCOME" | "EXPENSE"
    date: string
    categoryId?: string
}

export function CreateTransactionModal() {
    const [open, setOpen] = useState(false)
    const [isPending, startTransition] = useTransition()

    const [categories, setCategories] = useState<Category[]>([])

    useEffect(() => {
        getAllCategory().then(setCategories)
    }, [])



    function handleCreateTransaction(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault()

        const formData = new FormData(event.currentTarget)

        const descriptionValue = formData.get("description")
        const categoryIdValue = formData.get("categoryId")
        const amount = Number(formData.get("amount"))

        if (Number.isNaN(amount)) return

        const data = {
            title: formData.get("title") as string,
            description: descriptionValue ? String(descriptionValue) : undefined,
            amount,
            type: formData.get("type") as "INCOME" | "EXPENSE",
            date: formData.get("date") as string,
            categoryId:
                typeof categoryIdValue === "string" && categoryIdValue.length > 0
                    ? categoryIdValue
                    : undefined,
        }

        startTransition(async () => {
            const result = await createTransactionAction(data)

            if (result?.success) {
                setOpen(false)
            }
        })
    }


    return (
        <>
            <Button onClick={() => setOpen(true)}>
                + Nova transacao
            </Button>

            <Dialog open={open} onOpenChange={setOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Criar Transacao</DialogTitle>
                    </DialogHeader>

                    <form onSubmit={handleCreateTransaction} className="space-y-4">

                        <div>
                            <Label>Title</Label>
                            <input
                                type="text"
                                name="title"
                                className="w-full border rounded px-3 py-2"
                                placeholder="Ex: Almoço no restaurante"
                                required
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <Label>Type</Label>
                                <select
                                    className="w-full border rounded px-3 py-2"
                                    name="type"
                                    required
                                >
                                    <option value="EXPENSE">Expense</option>
                                    <option value="INCOME">Income</option>
                                </select>
                            </div>

                            <div>
                                <Label>Amount</Label>
                                <input
                                    type="number"
                                    step="0.01"
                                    name="amount"
                                    className="w-full border rounded px-3 py-2"
                                    placeholder="0.00"
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <Label>Date</Label>
                            <input
                                type="date"
                                name="date"
                                className="w-full border rounded px-3 py-2"
                                required
                            />
                        </div>

                        <div>
                            <Label>Description</Label>
                            <input
                                type="text"
                                name="description"
                                className="w-full border rounded px-3 py-2"
                                placeholder="Opcional"
                            />
                        </div>

                        <div>
                            <Label>Category</Label>
                            <select
                                className="w-full border rounded px-3 py-2"
                                name="categoryId"
                            >
                                <option value="">Select category</option>
                                {categories.map((category) => (
                                    <option key={category.id} value={category.id}>
                                        {category.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <Button type="submit" className="w-full" disabled={isPending}>
                            {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            {isPending ? "Salvando..." : "Save Transaction"}
                        </Button>

                    </form>

                </DialogContent>
            </Dialog>
        </>
    )
}
