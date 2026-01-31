import { FastifyInstance } from "fastify"
import { auth } from "../../middleware/auth"
import z from "zod"
import { BadRequestError } from "../_errors/bad-request-error"
import { ZodTypeProvider } from "fastify-type-provider-zod"
import { prisma } from "../../../libs/prisma"

export async function createTransaction(app: FastifyInstance) {
    app
        .withTypeProvider<ZodTypeProvider>()
        .register(auth)
        .post(
            "/transaction",
            {
                schema: {
                    tags: ["Transaction"],
                    summary: "Create new transaction",
                    body: z.object({
                        title: z.string(),
                        description: z.string().optional(),
                        amount: z.number(),
                        type: z.enum(["INCOME", "EXPENSE"]),
                        date: z.coerce.date(),
                        categoryId: z.string().uuid().optional(),
                    }),
                    response: {
                        201: z.object({
                            message: z.string(),
                        }),
                    },
                },
            },
            async (request, reply) => {
                const userId = await request.getCurrentUserId()

                if (!userId) {
                    throw new BadRequestError("User not found.")
                }

                const { title, description, amount, type, date, categoryId } =
                    request.body

                const transaction = await prisma.transaction.create({
                    data: {
                        title,
                        description,
                        amount,
                        type,
                        date,
                        userId,
                        categoryId,
                    },
                })

                return reply.status(201).send({
                    message: "Transaction created successfully",
                })
            }
        )
}
