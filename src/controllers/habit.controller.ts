import { NextFunction, Request, Response } from 'express'
import { HabitSchema } from '../schemas/habit.schema'
import * as habitService from '../services/habit.service'

export const createHabit = async (req: Request, res: Response, next: NextFunction) => {
	try {
		const habit = await habitService.createHabit(req.body)
		res.status(201).json(habit)
	} catch (err) {
		next(err)
	}
}

export const getUserHabits = async (req: Request, res: Response, next: NextFunction) => {
	try {
		const userId = Number(req.params.userId)
		const habits = await habitService.getUserHabits(userId)
		res.json(habits)
	} catch (err) {
		next(err)
	}
}

export const getHabitById = async (req: Request, res: Response, next: NextFunction) => {
	try {
		const id = Number(req.params.id)
		const habit = await habitService.getHabitById(id)
		if (!habit) return res.status(404).json({ message: 'Habit not found' })
		res.json(habit)
	} catch (err) {
		next(err)
	}
}

export const deleteHabit = async (req: Request, res: Response, next: NextFunction) => {
	try {
		const id = Number(req.params.id)
		await habitService.deleteHabit(id)
		res.status(204).send()
	} catch (err) {
		next(err)
	}
}

export const updateHabit = async (req: Request, res: Response, next: NextFunction) => {
	try {
		const id = Number(req.params.id)
		const data = HabitSchema.partial().parse(req.body)
		const updated = await habitService.updateHabit(id, data)
		res.json(updated)
	} catch (err) {
		next(err)
	}
}
