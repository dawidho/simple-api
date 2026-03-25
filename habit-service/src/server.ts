import express from 'express'
import { config } from './config'
import { habitRouter } from './routes/habits'

const app = express()

app.use(express.json())
app.use('/v1/api', habitRouter)

app.listen(config.port, config.host, () => {
  console.log(`Habit service listening on http://${config.host}:${config.port}`)
})
