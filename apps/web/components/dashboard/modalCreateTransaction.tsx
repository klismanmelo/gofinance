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
import { getAllCategory } from "@/http/getAllCategory"

export interface Category {
    id: string
    name: string
    color?: string
    icon?: string
    createdAt: string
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

        const data = {
            type: formData.get('type'),
            amout: formData.get('amout'),
            description: formData.get('description'),
            category: formData.get('category'),
        }

        console.log(data)

        /*startTransition(async () => {
            const result = await createTransactionAction(formData)
            console.log(result)

            if (result?.success) {
                setOpen(false)
            }
        })
            */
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
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <Label>Type</Label>
                                <select
                                    className="w-full border rounded px-3 py-2"
                                    name="type"
                                    required
                                >
                                    <option value="expense">Expense</option>
                                    <option value="income">Income</option>
                                </select>
                            </div>

                            <div>
                                <Label>Amount</Label>
                                <input
                                    type="number"
                                    step="0.01"
                                    className="w-full border rounded px-3 py-2"
                                    placeholder="0.00"
                                    name="amount"
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <Label>Description</Label>
                            <input
                                type="text"
                                className="w-full border rounded px-3 py-2"
                                placeholder="e.g. Grocery Shopping"
                                name="description"
                            />
                        </div>

                        <div>
                            <Label>Category</Label>
                            <select
                                className="w-full border rounded px-3 py-2"
                                name="category"
                            >
                                <option value="">Select category</option>
                                {categories.map((category) => (
                                    <option key={category.id} value={category.name}>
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
