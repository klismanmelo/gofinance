import { prisma } from "@/src/libs/prisma"

interface GetUserTransactionsParams {
    userId: string
    from?: Date
    to?: Date
}

export async function getUserTransactions({
    userId,
    from,
    to,
}: GetUserTransactionsParams) {
    return prisma.transaction.findMany({
        where: {
            userId,
            date: {
                ...(from && { gte: from }),
                ...(to && { lte: to }),
            },
        },
        orderBy: {
            date: "asc",
        },
    })
}
