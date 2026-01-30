import { FastifyInstance } from "fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import { hash } from "bcryptjs";
import z from "zod";
import { prisma } from "../../../libs/prisma";

export async function createUserRoutes(app: FastifyInstance) {
    app.withTypeProvider<ZodTypeProvider>().post('/users', {
        schema: {
            tags: ['Authentication'],
            summary: 'Create a new user',
            body: z.object({
                username: z.string().min(3),
                email: z.string().email(),
                password: z.string().min(6),
            }),
            response: {
                201: z.object({
                    message: z.string(),
                }),
                400: z.object({
                    message: z.string(),
                }),
            },
        },
    }, async (request, reply) => {
        const { username, email, password } = request.body

        const withSameEmail = await prisma.user.findUnique({
            where: { email },
        })

        if (withSameEmail) {
            return reply.status(400).send({ message: 'Email already in use' })
        }

        const hashedPassword = await hash(password, 10)

        await prisma.user.create({
            data: {
                name: username,
                email,
                passwordHash: hashedPassword,
            },
        })

        return reply.status(201).send({ message: 'User created successfully' })
    })
}