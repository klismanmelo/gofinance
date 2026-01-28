import { FastifyInstance } from "fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import bcrypt from "bcryptjs";
import z from "zod";

export async function createUserRoutes(app: FastifyInstance) {
    app.withTypeProvider<ZodTypeProvider>().post('/users', {
        schema: {
            body: z.object({
                username: z.string().min(3),
                email: z.string().email(),
                password: z.string().min(6),
            }),
            response: {
                201: z.object({
                    message: z.string(),
                }),
            },
        },
    }, async (request, reply) => {
        const { username, email, password } = request.body

        const hashedPassword = await bcrypt.hashSync(password, 10)

        const user = { username, email, password: hashedPassword }

        return { message: 'User created successfully' }
    })
}