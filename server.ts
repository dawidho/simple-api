import express from 'express'
import userRoutes from './src/routes/user.routes'
import { config } from './src/config/config'
import { errorHandler } from './src/middlewares/error.handler'

const app = express()

app.use(express.json())

app.use('/v1/api', userRoutes)

app.use(errorHandler)

app.listen(config.port, config.host, () => console.log(`Server listening on http://${config.host}:${config.port}`))
