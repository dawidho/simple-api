import { Router } from 'express'
import bcrypt from 'bcrypt'
import { z } from 'zod'
import { prisma } from '../prisma'
import { requireAuth } from '../middlewares/auth'

const createUserSchema = z.object({
  email: z.email(),
  login: z.string().min(3),
  password: z.string().min(6),
})

const updateUserSchema = z.object({
  email: z.email().optional(),
  login: z.string().min(3).optional(),
  password: z.string().min(6).optional(),
})

export const userRouter = Router()

userRouter.get('/users', async (_req, res, next) => {
  try {
    const users = await prisma.user.findMany({
      select: { id: true, email: true, login: true },
    })
    res.status(200).json(users)
  } catch (error) {
    next(error)
  }
})

userRouter.get('/users/:userId', requireAuth, async (req, res, next) => {
	try {
		const userId = Number(req.params.userId)
		if (req.user?.userId !== userId) {
			res.status(403).json({ message: 'Forbidden' })
			return
		}
		const user = await prisma.user.findUnique({
			where: { id: userId },
			select: { id: true, email: true, login: true },
		})
		if (!user) {
			res.status(404).json({ message: 'User not found' })
			return
		}
		res.status(200).json(user)
	} catch (error) {
		next(error)
	}
})

userRouter.post('/users', async (req, res, next) => {
  try {
    const body = createUserSchema.parse(req.body)
    const hashedPassword = await bcrypt.hash(body.password, 10)
    const user = await prisma.user.create({
      data: { ...body, password: hashedPassword },
      select: { id: true, email: true, login: true },
    })
    res.status(201).json(user)
  } catch (error) {
    next(error)
  }
})

userRouter.patch('/users/:userId', requireAuth, async (req, res, next) => {
	try {
		const userId = Number(req.params.userId)
		if (req.user?.userId !== userId) {
			res.status(403).json({ message: 'Forbidden' })
			return
		}
		const body = updateUserSchema.parse(req.body)
		const data = { ...body } as { email?: string; login?: string; password?: string }
		if (body.password) {
			data.password = await bcrypt.hash(body.password, 10)
		}
		const user = await prisma.user.update({
			where: { id: userId },
			data,
			select: { id: true, email: true, login: true },
		})
		res.status(200).json(user)
	} catch (error) {
		next(error)
	}
})

userRouter.delete('/users/:userId', requireAuth, async (req, res, next) => {
	try {
		const userId = Number(req.params.userId)
		if (req.user?.userId !== userId) {
			res.status(403).json({ message: 'Forbidden' })
			return
		}
		await prisma.user.delete({ where: { id: userId } })
		res.status(204).send()
	} catch (error) {
		next(error)
	}
})
