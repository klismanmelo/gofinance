import { FastifyInstance } from "fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import z from "zod";
import { prisma } from "../../../libs/prisma";
import { compare } from "bcryptjs";

export async function authUserPassswordRoutes(app: FastifyInstance) {
    app.withTypeProvider<ZodTypeProvider>().post('/session/password', {
        schema: {
            tags: ['Authentication'],
            summary: 'Authenticate a user',
            body: z.object({
                email: z.string().email(),
                password: z.string().min(6),
            })
        },
    }, async (request, reply) => {
        const { email, password } = request.body

        const userFromEmail = await prisma.user.findUnique({
            where: { email }
        })

        if (!userFromEmail) {
            return reply.status(401).send({ message: 'Invalid credentials' });
        }

        if (userFromEmail.passwordHash === null) {
            return reply.status(404).send({ message: 'User not have a password, try social login.' });
        }

        const isPasswordCorrect = await compare(password, userFromEmail.passwordHash);

        if (!isPasswordCorrect) {
            return reply.status(401).send({ message: 'Invalid credentials' });
        }

        const token = await reply.jwtSign(
            {
                sub: userFromEmail.id,
            },
            {
                sign: {
                    expiresIn: '7 days',
                }
            }
        )

        return reply.status(200).send({ message: 'Authentication successful', token })
    })
}