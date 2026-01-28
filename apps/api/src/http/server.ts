import { fastify } from 'fastify'
import { createUserRoutes } from './routes/createUserRoutes'
import fastifySwagger from '@fastify/swagger'
import {
    jsonSchemaTransform,
    serializerCompiler,
    validatorCompiler,
    ZodTypeProvider
} from 'fastify-type-provider-zod'
import { getUserProfile } from './routes/getUserProfileRoutes'


const server = fastify()

server.withTypeProvider<ZodTypeProvider>()
server.setValidatorCompiler(validatorCompiler)
server.setSerializerCompiler(serializerCompiler)

server.register(fastifySwagger, {
    openapi: {
        info: {
            title: 'GoFinance API',
            version: '1.0.0',
        },
    },
    transform: jsonSchemaTransform,
})

server.register(createUserRoutes)
server.register(getUserProfile)

server.listen({ port: 3333 }, (err, address) => {
    if (err) {
        console.error(err)
        process.exit(1)
    }
    console.log(`Server listening at ${address}`)
})