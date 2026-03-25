import { Router } from 'express'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { z } from 'zod'
import { prisma } from '../prisma'
import { config } from '../config'

const loginSchema = z.object({
  login: z.string().min(1),
  password: z.string().min(1),
})

const refreshSchema = z.object({
  refreshToken: z.string().min(1),
})

const generateTokens = (userId: number) => {
  const accessToken = jwt.sign({ userId }, config.jwtSecret, { expiresIn: '15m' })
  const refreshToken = jwt.sign({ userId }, config.jwtRefreshSecret, { expiresIn: '7d' })
  return { accessToken, refreshToken }
}

export const authRouter = Router()

authRouter.post('/login', async (req, res, next) => {
  try {
    const body = loginSchema.parse(req.body)
    const user = await prisma.user.findFirst({ where: { login: body.login } })
    if (!user) {
      res.status(401).json({ message: 'Invalid credentials' })
      return
    }
    const valid = await bcrypt.compare(body.password, user.password)
    if (!valid) {
      res.status(401).json({ message: 'Invalid credentials' })
      return
    }
    const tokens = generateTokens(user.id)
    res.status(200).json({
      user: { id: user.id, email: user.email, login: user.login },
      ...tokens,
    })
  } catch (error) {
    next(error)
  }
})

authRouter.post('/refresh', async (req, res, next) => {
  try {
    const body = refreshSchema.parse(req.body)
    const payload = jwt.verify(body.refreshToken, config.jwtRefreshSecret) as { userId: number }
    const tokens = generateTokens(payload.userId)
    res.status(200).json(tokens)
  } catch (error) {
    next(error)
  }
})
