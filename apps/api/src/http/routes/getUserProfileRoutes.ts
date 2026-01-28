import { FastifyInstance } from "fastify";
import { prisma } from "../../libs/prisma";

export async function getUserProfile(app: FastifyInstance) {
    app.get('/user/profile', {}, async (request, reply) => {
        // Simulated user profile data
        const userProfile = prisma.user.findMany(
            {
                select: {
                    id: true,
                    name: true,
                    email: true,
                },
            }
        )

        if (!userProfile) {
            return reply.status(404).send({ message: 'User profile not found' });
        }

        return reply.send({ message: 'USer finde' });
    });
}