// Repository for Habit
import prisma from '../prisma/prismaClient'
import { HabitDto } from '../../dtos/habit.dto'

export const createHabit = async (habit: HabitDto) => prisma.habit.create({ data: habit })
export const findHabitsByUser = async (userId: number) => prisma.habit.findMany({ where: { userId } })
export const findHabitById = async (id: number) => prisma.habit.findUnique({ where: { id } })
export const deleteHabit = async (id: number) => prisma.habit.delete({ where: { id } })
export const updateHabit = async (id: number, data: Partial<HabitDto>) => prisma.habit.update({ where: { id }, data })
