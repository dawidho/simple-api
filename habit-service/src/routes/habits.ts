import { Router } from 'express'
import { z } from 'zod'
import { prisma } from '../prisma'
import { requireAuth } from '../middlewares/auth'

const createHabitSchema = z.object({
	userId: z.number().int().positive().optional(),
	name: z.string().min(1),
	description: z.string().optional(),
})

const updateHabitSchema = z.object({
	userId: z.number().int().positive().optional(),
	name: z.string().min(1).optional(),
	description: z.string().optional(),
})

export const habitRouter = Router()

habitRouter.post('/habits', requireAuth, async (req, res, next) => {
	try {
		const body = createHabitSchema.parse(req.body)
		const userIdFromToken = req.user!.userId

		if (body.userId && body.userId !== userIdFromToken) {
			res.status(403).json({ message: 'Forbidden' })
			return
		}

		const habit = await prisma.habit.create({
			data: { userId: userIdFromToken, name: body.name, description: body.description },
		})
		res.status(201).json(habit)
	} catch (error) {
		next(error)
	}
})

habitRouter.get('/habits/user/:userId', requireAuth, async (req, res, next) => {
	try {
		const userId = Number(req.params.userId)
		if (req.user!.userId !== userId) {
			res.status(403).json({ message: 'Forbidden' })
			return
		}
		const habits = await prisma.habit.findMany({ where: { userId } })
		res.status(200).json(habits)
	} catch (error) {
		next(error)
	}
})

habitRouter.get('/habits/:id', requireAuth, async (req, res, next) => {
	try {
		const id = Number(req.params.id)
		const habit = await prisma.habit.findUnique({ where: { id } })
		if (!habit) {
			res.status(404).json({ message: 'Habit not found' })
			return
		}
		if (habit.userId !== req.user!.userId) {
			res.status(403).json({ message: 'Forbidden' })
			return
		}
		res.status(200).json(habit)
	} catch (error) {
		next(error)
	}
})

habitRouter.put('/habits/:id', requireAuth, async (req, res, next) => {
	try {
		const id = Number(req.params.id)
		const existing = await prisma.habit.findUnique({ where: { id } })
		if (!existing) {
			res.status(404).json({ message: 'Habit not found' })
			return
		}
		if (existing.userId !== req.user!.userId) {
			res.status(403).json({ message: 'Forbidden' })
			return
		}

		const body = updateHabitSchema.parse(req.body)
		if (body.userId && body.userId !== req.user!.userId) {
			res.status(403).json({ message: 'Forbidden' })
			return
		}

		// Disallow changing ownership; update only mutable fields.
		const habit = await prisma.habit.update({
			where: { id },
			data: { name: body.name, description: body.description },
		})
		res.status(200).json(habit)
	} catch (error) {
		next(error)
	}
})

habitRouter.delete('/habits/:id', requireAuth, async (req, res, next) => {
	try {
		const id = Number(req.params.id)
		const existing = await prisma.habit.findUnique({ where: { id } })
		if (!existing) {
			res.status(404).json({ message: 'Habit not found' })
			return
		}
		if (existing.userId !== req.user!.userId) {
			res.status(403).json({ message: 'Forbidden' })
			return
		}

		await prisma.habit.delete({ where: { id } })
		res.status(204).send()
	} catch (error) {
		next(error)
	}
})
