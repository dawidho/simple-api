// Service for Habit
import { HabitDto } from '../dtos/habit.dto'
import * as habitRepo from '../database/repository/habit.repository'

export const createHabit = async (habit: HabitDto) => {
	try {
		return await habitRepo.createHabit(habit)
	} catch (error) {
		throw error
	}
}

export const getUserHabits = async (userId: number) => {
	try {
		return await habitRepo.findHabitsByUser(userId)
	} catch (error) {
		throw error
	}
}

export const getHabitById = async (id: number) => {
	try {
		return await habitRepo.findHabitById(id)
	} catch (error) {
		throw error
	}
}

export const deleteHabit = async (id: number) => {
	try {
		return await habitRepo.deleteHabit(id)
	} catch (error) {
		throw error
	}
}

export const updateHabit = async (id: number, data: Partial<HabitDto>) => {
	try {
		return await habitRepo.updateHabit(id, data)
	} catch (error) {
		throw error
	}
}
