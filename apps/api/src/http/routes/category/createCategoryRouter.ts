import { FastifyInstance } from "fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import { auth } from "../../middleware/auth";
import { prisma } from '../../../libs/prisma'
import z from "zod";
import { BadRequestError } from "../_errors/bad-request-error";

export async function createCategory(app: FastifyInstance) {
    app
        .withTypeProvider<ZodTypeProvider>()
        .register(auth)
        .post(
            "/categories",
            {
                schema: {
                    tags: ["Category"],
                    summary: "Create a new category",
                    body: z.object({
                        name: z.string().min(3),
                        color: z.string().optional(),
                        icon: z.string().optional(),
                    }),
                    response: {
                        201: z.object({
                            message: z.string()
                        }),
                    },
                },
            },
            async (request, reply) => {
                const userId = await request.getCurrentUserId()

                if (!userId) {
                    throw new BadRequestError('User not found.')
                }

                const { name, color, icon } = request.body;

                const category = await prisma.category.create({
                    data: {
                        name,
                        color,
                        icon,
                        userId,
                    },
                });

                if (!category) {
                    throw new BadRequestError('Category do not created')
                }

                return reply.status(201).send({ message: 'Category created successfully' })
            }
        );
}
