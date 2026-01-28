import { fastify } from 'fastify'
import { fastifyJwt } from '@fastify/jwt'
import { createUserRoutes } from './routes/createUserRouter'
import fastifySwagger from '@fastify/swagger'
import {
    jsonSchemaTransform,
    serializerCompiler,
    validatorCompiler,
    ZodTypeProvider
} from 'fastify-type-provider-zod'
import { getUserProfile } from './routes/getUserProfileRouter'
import { authUserPassswordRoutes } from './routes/authUserPasswordRouter'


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
        servers: []
    },
    transform: jsonSchemaTransform,
})

server.register(fastifyJwt, {
    secret: 'super-secret-key',
})

server.register(createUserRoutes)
server.register(getUserProfile)
server.register(authUserPassswordRoutes)

server.listen({ port: 3333 }, (err, address) => {
    if (err) {
        console.error(err)
        process.exit(1)
    }
    console.log(`Server listening at ${address}`)
})