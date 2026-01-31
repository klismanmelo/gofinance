"use client"

import { useState, useTransition } from "react"
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { createCategoryAction } from "@/app/dashboard/actions/createCategoryAction"
import { Loader2 } from "lucide-react"


export function CreateCategoryModal() {
    const [open, setOpen] = useState(false)
    const [isPending, startTransition] = useTransition()


    function handleCreateCategory(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault()
        isPending
        const formData = new FormData(event.currentTarget)


        startTransition(async () => {
            const result = await createCategoryAction(formData)
            console.log(result)
            if (result.success) {
                setOpen(false)
            } else {
                alert("Aalum erro inesperado ocorreu")
            }
        });
    }

    return (
        <>
            <Button onClick={() => setOpen(true)}>
                Nova categoria
            </Button>

            <Dialog open={open} onOpenChange={setOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Criar categoria</DialogTitle>
                    </DialogHeader>

                    <form onSubmit={handleCreateCategory} className="space-y-4">
                        <input
                            className="w-full border rounded px-3 py-2"
                            placeholder="Nome da categoria"
                            name="name"
                            required
                        />

                        <input
                            className="w-full border rounded px-3 py-2"
                            placeholder="Cor da categoria"
                            name="color"
                        />

                        <input
                            className="w-full border rounded px-3 py-2"
                            placeholder="Ícone da categoria"
                            name="icon"
                        />

                        <Button type="submit" className="w-full" disabled={isPending}>
                            {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            {isPending ? "Salvando..." : "Salvar"}
                        </Button>
                    </form>
                </DialogContent>
            </Dialog>
        </>
    )
}
