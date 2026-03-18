import express from 'express'
import userRoutes from './src/routes/user.routes'
import habitRoutes from './src/routes/habit.routes'
import authRoutes from './src/routes/auth.routes'
import { config } from './src/config/config'
import { errorHandler } from './src/middlewares/error.handler'

const app = express()

app.use(express.json())

app.use('/v1/api', userRoutes)
app.use('/v1/api', habitRoutes)
app.use('/v1/api', authRoutes)

app.use(errorHandler)

app.listen(config.port, config.host, () => console.log(`Server listening on http://${config.host}:${config.port}`))
