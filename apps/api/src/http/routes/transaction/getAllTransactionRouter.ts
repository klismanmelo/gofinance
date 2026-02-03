import { FastifyInstance } from "fastify";
import { auth } from "../../middleware/auth";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import z from 'zod'
import { BadRequestError } from "../_errors/bad-request-error";
import { prisma } from "../../../libs/prisma";
import { getUserTransactions } from "@/src/http/services/transaction-service"

export async function getAllTrnsaction(app: FastifyInstance) {
    app
        .withTypeProvider<ZodTypeProvider>()
        .register(auth)
        .get('/transactions', {
            schema: {
                tags: ['Transaction'],
                summary: "Get All Transacions",
                response: {
                    200: z.array(
                        z.object({
                            id: z.string().uuid(),
                            title: z.string(),
                            description: z.string().optional(),
                            amount: z.number(),
                            type: z.enum(["INCOME", "EXPENSE"]),
                            date: z.coerce.date(),
                            categoryId: z.string().uuid().optional(),
                        })
                    )
                }
            }
        }, async (request, reply) => {
            const userId = await request.getCurrentUserId()

            if (!userId) {
                throw new BadRequestError("User not found")
            }

            const transactions = await prisma.transaction.findMany({
                where: {
                    userId
                },

                orderBy: {
                    date: 'asc'
                }
            })

            const transaction = getUserTransactions({ userId })

            const formattedTransactions = transactions.map(transaction => ({
                id: transaction.id,
                title: transaction.title,
                description: transaction.description ?? undefined,
                amount: Number(transaction.amount),
                type: transaction.type,
                date: transaction.date,
                categoryId: transaction.categoryId ?? undefined,
            }))

            return reply.status(200).send(formattedTransactions)
        })
}