import { FastifyInstance } from "fastify"
import { ZodTypeProvider } from "fastify-type-provider-zod"
import { auth } from "../../middleware/auth"
import z from "zod"
import { BadRequestError } from "../_errors/bad-request-error"
import { getTransactionAnalysis } from "@/src/http/services/transaction-analysis"

export async function getTransactionAnalytics(app: FastifyInstance) {
    app
        .withTypeProvider<ZodTypeProvider>()
        .register(auth)
        .get(
            "/transactions/analysis",
            {
                schema: {
                    tags: ["Transaction"],
                    summary: "Get user transaction analytics by period",

                    querystring: z.object({
                        period: z.enum(["7d", "30d", "month"]),
                    }),

                    response: {
                        200: z.object({
                            period: z.enum(["7d", "30d", "month"]),
                            total_expense: z.number(),
                            categories: z.array(
                                z.object({
                                    categoryId: z.string(),
                                    total: z.number(),
                                    percentage: z.number(),
                                })
                            ),
                        }),
                    },
                },
            },
            async (request, reply) => {
                const userId = await request.getCurrentUserId()

                if (!userId) {
                    throw new BadRequestError("User not found")
                }

                const { period } = request.query

                const analysis = await getTransactionAnalysis({
                    userId,
                    period,
                })

                return reply.status(200).send(analysis)
            }
        )
}
