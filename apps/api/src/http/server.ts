import { fastify } from 'fastify'
import { fastifyJwt } from '@fastify/jwt'
import fastifySwagger from '@fastify/swagger'
import fastifySaggerUI from '@fastify/swagger-ui'
import {
    jsonSchemaTransform,
    serializerCompiler,
    validatorCompiler,
    ZodTypeProvider
} from 'fastify-type-provider-zod'
import { getUserProfile } from './routes/user/getUserProfileRouter'
import { authUserPassswordRoutes } from './routes/user/authUserPasswordRouter'
import { createUserRoutes } from './routes/user/createUserRouter'
import { createCategory } from './routes/category/createCategoryRouter'
import { getAllCategories } from './routes/category/getAllCategoryRouter'
import { createTransaction } from './routes/transaction/createTransactionRouter'
import { getAllTrnsaction } from './routes/transaction/getAllTransactionRouter'
import { getTransactionAnalytics } from './routes/transaction/getTransactionAnaytics'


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

server.register(fastifySaggerUI, {
    routePrefix: '/docs'
})

server.register(fastifyJwt, {
    secret: 'super-secret-key',
})

server.register(createUserRoutes)
server.register(getUserProfile)
server.register(authUserPassswordRoutes)
server.register(createCategory)
server.register(getAllCategories)
server.register(createTransaction)
server.register(getAllTrnsaction)
server.register(getTransactionAnalytics)

server.listen({ port: 3333 }, (err, address) => {
    if (err) {
        console.error(err)
        process.exit(1)
    }
    console.log(`Server listening at ${address}`)
})