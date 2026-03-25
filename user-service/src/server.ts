import express from 'express'
import { userRouter } from './routes/users'
import { authRouter } from './routes/auth'
import { config } from './config'

const app = express()

app.use(express.json())
app.use('/v1/api', userRouter)
app.use('/v1/api', authRouter)

app.listen(config.port, config.host, () => {
  console.log(`User service listening on http://${config.host}:${config.port}`)
})
