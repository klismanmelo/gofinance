"use client"

import { getAllTransaction } from "@/http/get-all-trasaction"
import { useCallback, useEffect, useState } from "react"

interface Transaction {
    id: string
    title: string
    description?: string
    amount: number
    type: "INCOME" | "EXPENSE"
    date: string // ISO string (JSON)
    categoryId?: string
}

export function TransactionsList() {
    const [transactions, setTransactions] = useState<Transaction[]>([])
    const [loading, setLoading] = useState(true)

    const loadTransactions = useCallback(async () => {
        setLoading(true)
        const data = await getAllTransaction()
        setTransactions(data)
        setLoading(false)
    }, [])

    useEffect(() => {
        loadTransactions()
    }, [loadTransactions])

    return (
        <ul className="space-y-2">
            {transactions.map(transaction => (
                <li
                    key={transaction.id}
                    className="flex justify-between rounded border p-3"
                >
                    <div>
                        <strong>{transaction.title}</strong>
                        {transaction.description && (
                            <p className="text-sm text-muted-foreground">
                                {transaction.description}
                            </p>
                        )}
                    </div>

                    <span
                        className={
                            transaction.type === "INCOME"
                                ? "text-green-600"
                                : "text-red-600"
                        }
                    >
                        {transaction.type === "INCOME" ? "+" : "-"} R${" "}
                        {transaction.amount}
                    </span>
                </li>
            ))}
        </ul>
    )
}
