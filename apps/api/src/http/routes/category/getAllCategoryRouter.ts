import { FastifyInstance } from "fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import { auth } from "../../middleware/auth";
import { prisma } from "../../../libs/prisma";
import z from "zod"

export async function getAllCategories(app: FastifyInstance) {
    app
        .withTypeProvider<ZodTypeProvider>()
        .register(auth)
        .get('/categories',
            {
                schema: {
                    tags: ["Category"],
                    summary: "Get all user categories",
                    security: [{ bearerAuth: [] }],
                    response: {
                        200: z.array(
                            z.object({
                                id: z.string().uuid(),
                                name: z.string(),
                                color: z.string().nullable(),
                                icon: z.string().nullable(),
                                createdAt: z.date(),
                            })
                        ),
                    },
                },
            },
            async (request, reply) => {
                //return all user categories 
                const userId = await request.getCurrentUserId()

                const categories = await prisma.category.findMany({
                    where: {
                        userId
                    },
                    orderBy: {
                        createdAt: "asc"
                    }
                })

                return reply.status(200).send(categories)
            })
}